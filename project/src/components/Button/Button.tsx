import type { ComponentPropsWithoutRef, ReactNode } from "react";
import styles from "./Button.module.scss";

type ButtonVariant = "primary" | "secondary";

interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  /**
   * 버튼 내부에 표시될 콘텐츠 (텍스트, 아이콘 등)
   */
  children: ReactNode;
  /**
   * 버튼의 시각적 스타일 (기본값: 'secondary')
   */
  variant?: ButtonVariant;
}

/**
 * 프로젝트의 공통 버튼 컴포넌트.
 * 디자인 시스템에 정의된 스타일을 적용합니다.
 *
 * @example
 * <Button variant="primary" onClick={handleClick}>견적 문의</Button>
 * <Button>더 알아보기</Button>
 */
export const Button = ({
  children,
  variant = "secondary",
  className,
  type = "button",
  ...rest
}: ButtonProps) => {
  // 기본 'button' 클래스와 variant에 따른 클래스를 조합합니다.
  // 외부에서 전달된 className도 함께 적용합니다.
  const buttonClasses = [styles.button, styles[variant], className]
    .filter(Boolean) // null, undefined 등 falsy 값 제거
    .join(" ");

  return (
    <button className={buttonClasses} type={type} {...rest}>
      {children}
    </button>
  );
};
