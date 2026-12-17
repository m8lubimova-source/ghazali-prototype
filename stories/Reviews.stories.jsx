import React, { useState } from "react";
import * as K from "../src/kit";
import img from "../images/rug3.webp";
export default { title: "Отзывы/Оценки и фото" };
export const RatingInput = {
  name: "Поставить оценку",
  render: function Rate() {
    let [value, set] = useState(4);
    return <K.RatingInput value={value} onChange={set} />;
  },
};
export const RatingStars = {
  name: "Рейтинг",
  args: { value: 4, count: 23 },
  render: (a) => <K.RatingStars {...a} />,
};
export const AddPhotoButton = {
  name: "Добавить фото",
  render: () => <K.AddPhotoButton />,
};
export const PhotoThumbnail = {
  name: "Превью фотографии",
  render: function Photo() {
    const [visible, set] = useState(true);
    return visible ? (
      <K.PhotoThumbnail src={img} onRemove={() => set(false)} />
    ) : (
      <K.LinkButton onClick={() => set(true)}>Вернуть</K.LinkButton>
    );
  },
};
export const PhotoUpload = {
  name: "Загрузка",
  args: { maxFiles: 5, maxSizeMb: 10 },
  render: (a) => <K.PhotoUpload {...a} />,
};
export const ReviewCard = {
  name: "Отзыв",
  parameters: { width: 410 },
  args: {
    author: "Анна, Казань",
    text: "Совпал с фото. Через два дня следы от рулона ушли.",
    date: "12 октября",
    rating: 5,
  },
  render: (a) => (
    <div className="reviews grid kit-card">
      <K.ReviewCard {...a} photos={[img]} />
    </div>
  ),
};
