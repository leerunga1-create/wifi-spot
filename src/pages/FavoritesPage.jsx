import React from 'react'
import { useFavoritesContext } from '../contexts/FavoritesContext'
import { Link } from 'react-router-dom'

const FavoritesPage = () => {

    const { favorites, remove } = useFavoritesContext()

    return (
        <div className='mx-auto max-w-5xl px-4 py-8'>

            <div className='mb-8'>
                <p className='mb-2 text-xs font-bold tracking-[0.2em] text-violet-500'>
                    MY COLLECTION
                </p>

                <h1 className='text-3xl font-bold tracking-tight text-slate-800'>
                    나의 문화생활
                </h1>

                <p className='mt-2 text-sm leading-relaxed text-slate-500'>
                    가보고 싶은 문화행사를 모아 나만의 문화생활을 계획해 보세요.
                </p>
            </div>

            <div className='mb-4 flex items-center justify-between'>
                <h2 className='text-sm font-semibold text-violet-700'>
                    저장한 문화행사
                </h2>

                <p className='text-xs text-slate-500'>
                    총 <b className='text-violet-600'>{favorites.length}</b>개의 행사
                </p>
            </div>

            {favorites.length === 0 && (
                <div className='rounded-3xl border border-dashed border-violet-200 bg-white px-6 py-16 text-center'>

                    <div className='mb-4 text-5xl'>♡</div>

                    <h3 className='text-lg font-bold text-slate-700'>
                        아직 저장한 문화행사가 없어요
                    </h3>

                    <p className='mt-2 text-sm text-slate-400'>
                        마음에 드는 행사를 찾아 즐겨찾기에 추가해 보세요.
                    </p>

                    <Link
                        to="/map"
                        className='mt-6 inline-block rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-700'
                    >
                        문화행사 둘러보기 →
                    </Link>
                </div>
            )}

            <ul className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>

                {favorites.map((f, i) => (
                    <li
                        key={i}
                        className='flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-violet-200 hover:shadow-md'
                    >

                        <div className='mb-4 flex items-center justify-between'>

                            <div className='flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-xl'>
                                🎭
                            </div>

                            <span
                                onClick={() => remove(f)}
                                className='flex h-9 w-9 cursor-pointer select-none items-center justify-center rounded-full text-xl text-rose-500 transition hover:bg-rose-50'
                                role="button"
                                aria-label="즐겨찾기 해제"
                            >
                                ❤
                            </span>

                        </div>

                        {f.codename && (
                            <span className='mb-2 w-fit rounded-md bg-violet-50 px-2 py-1 text-[11px] font-semibold text-violet-600'>
                                {f.codename}
                            </span>
                        )}

                        <div className='text-base font-bold leading-relaxed text-slate-800'>
                            {f.title}
                        </div>

                        <p className='mt-2 text-xs leading-relaxed text-slate-500'>
                            📍 {f.place}
                        </p>

                        {f.inquiry && (
                            <p className='mt-1 text-xs text-slate-400'>
                                ☎ {f.inquiry}
                            </p>
                        )}

                        <div className='mt-auto pt-5'>

                            <Link
                                to="/map"
                                state={{ selectedSpot: f }}
                                className='block rounded-xl bg-violet-50 px-4 py-3 text-center text-xs font-semibold text-violet-600 transition hover:bg-violet-600 hover:text-white'
                            >
                                지도에서 보기 →
                            </Link>

                            {/* 즐겨찾기 제거 버튼 추가 */}
                            <button
                                onClick={() => remove(f)}
                                className='mt-2 w-full rounded-xl bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-500 transition hover:bg-rose-100'
                            >
                                즐겨찾기에서 제거
                            </button>

                        </div>

                    </li>
                ))}

            </ul>
        </div>
    )
}

export default FavoritesPage