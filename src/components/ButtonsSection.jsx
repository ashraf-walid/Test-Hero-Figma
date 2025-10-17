import PrimaryButton from "./UI/PrimaryButton";
import SecondaryButton from "./UI/SecondaryButton";

export default function ButtonsSection() {
  return (
      <div className="flex flex-wrap justify-center gap-3 mt-14">
        <SecondaryButton text="اطلب استشارة مجانية" />
        <PrimaryButton text="ابدأ مشروعك الآن" />
      </div>
  );
}
