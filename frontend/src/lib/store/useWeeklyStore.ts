import { create } from "zustand";
import { api } from "@/lib/api";

interface Meal {
  mealType: string;
  title: string;
  recipe?: any;
  calories?: number;
}

interface DayPlan {
  date: string;
  meals: Meal[];
}

interface WeeklyPlan {
  id: string;
  startDate: string;
  planData: {
    week: DayPlan[];
  };
}

interface WeeklyStore {
  weeklyPlan: WeeklyPlan | null;

  // SETTER
  setWeeklyPlan: (plan: WeeklyPlan) => void;

  // FETCH DATA FROM BE
  fetchWeeklyPlan: (userId: string) => Promise<void>;

  // SELECTOR
  getDayPlan: (date: string) => DayPlan | undefined;
  getMeal: (date: string, mealType: string) => Meal | undefined;

  // UPDATE ONE MEAL
  updateMeal: (date: string, mealType: string, meal: Meal) => void;
}

export const useWeeklyStore = create<WeeklyStore>((set, get) => ({
  weeklyPlan: null,

  setWeeklyPlan: (plan) => set({ weeklyPlan: plan }),

  fetchWeeklyPlan: async (userId) => {
    try {
      // ENDPOINT INI HARUS SAMA DENGAN BE
      const res = await api.get(`/weekly-plans/${userId}`);
      set({ weeklyPlan: res.data });
    } catch (err) {
      console.log("Error fetching plan:", err);
    }
  },

  getDayPlan: (date) => {
    return get().weeklyPlan?.planData.week.find((d) => d.date === date);
  },

  getMeal: (date, mealType) => {
    const day = get().weeklyPlan?.planData.week.find((d) => d.date === date);
    return day?.meals.find((m) => m.mealType === mealType);
  },

  updateMeal: (date, mealType, meal) => {
    const plan = get().weeklyPlan;
    if (!plan) return;

    const updated = plan.planData.week.map((day) => {
      if (day.date !== date) return day;

      return {
        ...day,
        meals: day.meals.map((m) =>
          m.mealType === mealType ? meal : m
        )
      };
    });

    set({
      weeklyPlan: {
        ...plan,
        planData: { week: updated }
      }
    });
  }
}));
