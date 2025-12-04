export default function News() {
  const news = [
    {
      title: "React Router оновлено до версії 7",
      date: "02 грудня 2025",
      text: "У новій версії підвищено продуктивність та покращено навігацію у великих SPA-додатках.",
    },
    {
      title: "Студенти матфаку презентували навчальні проєкти",
      date: "29 листопада 2025",
      text: "У межах курсу вебпрограмування було представлено понад 30 інноваційних проєктів.",
    },
    {
      title: "Запуск внутрішньої системи авторизації",
      date: "25 листопада 2025",
      text: "Університет впровадив нову систему логіну для студентів на основі React та Node.js.",
    },
  ];

  return (
    <div className="container">
      <h1>Новини</h1>

      {news.map((item, index) => (
        <div key={index} className="news-card">
          <h2>{item.title}</h2>
          <p className="date">{item.date}</p>
          <p>{item.text}</p>
          <button className="read-btn">Читати більше</button>
        </div>
      ))}
    </div>
  );
}
