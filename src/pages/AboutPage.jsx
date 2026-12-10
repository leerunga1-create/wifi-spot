import React from 'react'

const AboutPage = () => {
    return (
        <div className='mx-auto max-w-5xl'>
            <section className='rounded-2xl border border-slate-200 bg-white p-8 shadow-sm'>

                <h1 className='text-xl font-bold text-slate-800'>
                    About
                </h1>

                <p className='mt-3 text-sm leading-relaxed text-slate-500'>
                    Culture Spot은 다양한 문화행사와 공연, 전시 정보를
                    지도에서 쉽게 찾을 수 있는 서비스입니다.
                </p>

                <div className='mt-6 grid gap-3 sm:grid-cols-3'>

                    {/* 검색 */}
                    <div className='rounded-xl bg-violet-50 p-4'>
                        <div className='mb-2 text-2xl'>🔍</div>

                        <h2 className='text-sm font-bold text-violet-600'>
                            문화행사 검색
                        </h2>

                        <p className='mt-1 text-xs text-slate-500'>
                            행사 이름과 장소로 검색
                        </p>
                    </div>

                    {/* 지도 */}
                    <div className='rounded-xl bg-violet-50 p-4'>
                        <div className='mb-2 text-2xl'>🗺️</div>

                        <h2 className='text-sm font-bold text-violet-600'>
                            지도 탐색
                        </h2>

                        <p className='mt-1 text-xs text-slate-500'>
                            문화행사 위치 확인
                        </p>
                    </div>

                    {/* 즐겨찾기 */}
                    <div className='rounded-xl bg-violet-50 p-4'>
                        <div className='mb-2 text-2xl'>💜</div>

                        <h2 className='text-sm font-bold text-violet-600'>
                            즐겨찾기
                        </h2>

                        <p className='mt-1 text-xs text-slate-500'>
                            관심 있는 문화행사 저장
                        </p>
                    </div>

                </div>
            </section>
        </div>
    )
}

export default AboutPage