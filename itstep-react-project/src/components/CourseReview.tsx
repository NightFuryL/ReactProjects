import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import { Star, MessageSquarePlus, Lock, CheckCircle2 } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "@/features/auth";
import { initialReviewsData, type Review } from "../shared/api/mocks/reviews";

interface CourseReviewProps {
  courseId?: string;
  initialCourseName?: string;
}

export default function CourseReview({
  courseId = "c1",
  initialCourseName,
}: CourseReviewProps) {
  const { data: user } = useAuth();
  const isAuthenticated = Boolean(user);

  // Список відгуків для конкретного курсу
  const [reviews, setReviews] = useState<Review[]>(() =>
    initialReviewsData.filter((r) => r.courseId === courseId),
  );

  const [rating, setRating] = useState<number>(5);
  const [reviewText, setReviewText] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!reviewText.trim()) {
      toast.error("Будь ласка, напишіть текст відгуку");
      return;
    }

    const newReview: Review = {
      id: `r-${Date.now()}`,
      courseId,
      author: user?.name || "Авторизований студент",
      rating,
      text: reviewText.trim(),
      date: "Сьогодні",
    };

    setReviews((prev) => [newReview, ...prev]);
    setIsSubmitted(true);
    toast.success("Ваш відгук успішно опубліковано!");
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setReviewText("");
    setRating(5);
  };

  // Розрахунок середнього рейтингу
  const avgRating =
    reviews.length > 0
      ? (
          reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
        ).toFixed(1)
      : "5.0";

  return (
    <div className="flex flex-col gap-6">
      {/* Заголовок секції відгуків та статистика */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-200">
        <div>
          <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            Відгуки про курс {initialCourseName ? `«${initialCourseName}»` : ""}
          </h3>
          <p className="text-sm text-gray-500 mt-0.5">
            Думки та враження студентів, які пройшли або вивчають цей курс
          </p>
        </div>

        <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 px-3.5 py-1.5 rounded-xl self-start sm:self-auto">
          <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
          <span className="text-lg font-bold text-amber-900">{avgRating}</span>
          <span className="text-xs text-amber-700">
            ({reviews.length} відгуків)
          </span>
        </div>
      </div>

      {/* Блок додавання відгуку: ТІЛЬКИ для авторизованих користувачів */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6">
        <h4 className="text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
          <MessageSquarePlus className="w-5 h-5 text-blue-600" />
          Залишити свій відгук
        </h4>

        {isAuthenticated ? (
          isSubmitted ? (
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800">
              <div className="flex items-center gap-2 font-semibold">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                Дякуємо за ваш відгук!
              </div>
              <p className="text-sm mt-1 text-emerald-700">
                Ваша оцінка ({rating} ★) та коментар успішно додані до списку
                відгуків.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-3 px-3 py-1.5 text-xs font-semibold bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors cursor-pointer"
              >
                Написати ще один відгук
              </button>
            </div>
          ) : (
            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
              {/* Вибір рейтингу */}
              <div>
                <label className="text-xs font-semibold uppercase text-gray-500 block mb-1.5">
                  Ваша оцінка:
                </label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                        rating >= star
                          ? "bg-amber-100 text-amber-800 border border-amber-300"
                          : "bg-white text-gray-500 border border-gray-200 hover:bg-gray-100"
                      }`}
                    >
                      <Star
                        className={`w-4 h-4 ${
                          rating >= star
                            ? "fill-amber-400 text-amber-500"
                            : "text-gray-400"
                        }`}
                      />
                      <span>{star}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Текст коментаря */}
              <div>
                <label
                  htmlFor="review-textarea"
                  className="text-xs font-semibold uppercase text-gray-500 block mb-1.5"
                >
                  Ваш коментар:
                </label>
                <textarea
                  id="review-textarea"
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Опишіть ваші враження від курсу, складності завдань та роботи викладача..."
                  rows={3}
                  className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-y"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl shadow-sm transition-colors cursor-pointer"
                >
                  Опублікувати відгук
                </button>
              </div>
            </form>
          )
        ) : (
          /* Повідомлення для неавторизованого користувача */
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-900">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-100 rounded-lg text-amber-700">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">
                  Залишати відгуки можуть лише авторизовані користувачі
                </p>
                <p className="text-xs text-amber-700 mt-0.5">
                  Увійдіть у свій обліковий запис студента, щоб поділитися
                  враженнями про курс.
                </p>
              </div>
            </div>

            <Link
              to="/login"
              className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white text-xs font-semibold rounded-lg shadow-sm transition-colors whitespace-nowrap"
            >
              Увійти в акаунт
            </Link>
          </div>
        )}
      </div>

      {/* Список опублікованих відгуків */}
      <div className="flex flex-col gap-3">
        <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500">
          Усі відгуки студентів ({reviews.length})
        </h4>

        {reviews.length === 0 ? (
          <p className="text-sm text-gray-500 py-6 text-center bg-gray-50 rounded-xl border border-dashed border-gray-200">
            Поки що немає відгуків про цей курс. Будьте першим, хто поділиться
            своєю думкою!
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {reviews.map((r) => (
              <div
                key={r.id}
                className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs flex flex-col gap-2 transition-shadow hover:shadow-sm"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center">
                      {r.author.charAt(0)}
                    </div>
                    <div>
                      <span className="font-semibold text-sm text-gray-900 block leading-tight">
                        {r.author}
                      </span>
                      <span className="text-xs text-gray-400">{r.date}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                    <span className="text-xs font-bold text-amber-800">
                      {r.rating} / 5
                    </span>
                  </div>
                </div>

                <p className="text-sm text-gray-700 leading-relaxed mt-1">
                  {r.text}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
