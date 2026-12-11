import BrandLogo from "@/components/common/BrandLogo"

// 관리자 로고: '마인드브릿지' 글자 로고 이미지(의사 사이드바와 같은 그림) + 선택적으로 검정 '관리자' 배지
export default function AdminLogo({ badge = false }: { badge?: boolean }) {
    return (
        <div className="flex items-center gap-1.5">
            <BrandLogo width={badge ? 104 : 160} priority />
            {badge && (
                <span className="shrink-0 whitespace-nowrap rounded-full bg-text-strong px-[7px] py-0.5 text-micro-s font-bold text-white">관리자</span>
            )}
        </div>
    )
}
