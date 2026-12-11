import Image from "next/image"
import { cn } from "@/lib/utils"

// 마인드브릿지 글자 로고 (모바일 앱 로그인 로고와 같은 그림, 밝은 바탕용)
// 원본 665×173 → 가로 길이만 정하면 세로는 비율대로 맞춰진다
const LOGO = { src: "/assets/images/logo/mindbridge-logo.png", width: 665, height: 173 }

interface BrandLogoProps {
    width?: number
    priority?: boolean
    className?: string
}

export default function BrandLogo({ width = 140, priority, className }: BrandLogoProps) {
    return (
        <Image
            src={LOGO.src}
            alt="마인드브릿지"
            width={LOGO.width}
            height={LOGO.height}
            priority={priority}
            className={cn("h-auto", className)}
            style={{ width }}
        />
    )
}
