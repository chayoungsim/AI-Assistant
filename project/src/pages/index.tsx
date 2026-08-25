import { Button } from "@/components/Button/Button";

const HomePage = () => {
  const handleInquiryClick = () => {
    alert("견적 및 문의 페이지로 이동합니다.");
  };

  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "2rem",
        padding: "2rem",
        alignItems: "flex-start",
      }}
    >
      <h1>버튼 컴포넌트 사용 예시</h1>

      <section style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <Button variant="primary" onClick={handleInquiryClick}>
          견적 및 문의 (Primary)
        </Button>
        <Button variant="primary" disabled>
          문의 불가 (Disabled)
        </Button>
      </section>

      <section style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <Button variant="secondary">더 알아보기 (Secondary)</Button>
        <Button variant="secondary" disabled>
          선택 불가 (Disabled)
        </Button>
      </section>
    </main>
  );
};

export default HomePage;
