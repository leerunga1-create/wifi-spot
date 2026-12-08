
import React, { useMemo, useState } from 'react'
import MapView from '../components/MapView'
import cultureData from '../assets/culture.json'
const MapPage = () => {
    const [input, setInput] = useState('')
    const [q, setQ] = useState('')


    const filtered = useMemo(() => {
        const keyword = q.trim()

        // 수정 ① DATA 배열에 접근
        if (!keyword) return cultureData.DATA.slice(0, 50)

        // 수정 ② 문화행사 데이터 검색
        return cultureData.DATA
            .filter((x) =>
                (x.title + " " + x.place)
                    .toLowerCase()
                    .includes(keyword.toLowerCase())
            )

    }, [q])
    const onClickSearch = () => {
        setQ(input)
        setInput('')
    }

    return (
        <div className='grid gap-4 lg:h-[calc(100vh-2rem)] lg:grid-cols-[360px_minmax(0,1fr)]'>
            <section className='flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm'>
                <div className='border-b border-slate-100 px-5 py-3'>
                    <h1 className='text-base font-bold'>Map</h1>
                    <p className='text-xs text-slate-500'>
                        마커나 목록을 누르면 위치를 보여줘요
                    </p>
                </div>

                <div className='grid h-[45vh] lg:h-auto lg:flex-1'>
                    <MapView />
                </div>
            </section>

            <aside className='flex min-h-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:order-first'>
                <div className='px-5 pt-4'>
                    <h2 className='text-base font-bold'>Culture-spot</h2>

                    <p className='mt-1 text-xs text-slate-500'>
                        {/* 수정 ③ 전체 문화행사 개수 */}
                        전체 {cultureData.DATA.length.toLocaleString()}건 중
                        <b className='text-blue-600'>
                            {filtered.length}
                        </b>
                        건 표시
                    </p>
                </div>

                <div className='flex gap-2 border-b border-slate-100 px-5 py-3'>
                    <input
                        type="text"
                        value={input}
                        onKeyDown={(e) => e.key === 'Enter' && onClickSearch()}
                        onChange={(e) => {
                            setInput(e.target.value)
                            setQ(e.target.value)     // 칠 때마다 바로 검색
                        }}

                        placeholder='장소나 이름을 검색하세요'
                        className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                    />

                    <button className="shrink-0 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700" onClick={onClickSearch}>검색</button>
                </div>

                <ul className="max-h-[60vh] flex-1 space-y-2 overflow-auto p-3 lg:max-h-none">
                    {filtered.map((item, idx) => (
                        <li key={idx} className='cursor-pointer rounded-xl border border-slate-200 p-3 transition hover:border-slate-300 hover:bg-slate-50'>
                            <div className='min-w-0'>

                                {/* 수정 ④ 행사명 */}
                                <div className='truncate text-sm font-semibold'>
                                    {item.title}
                                </div>

                                {/* 수정 ⑤ 행사 장소 */}
                                <div className='mt-0.5 truncate text-xs text-slate-500'>
                                    {item.place}
                                </div>

                                <div className='mt-2 flex flex-wrap items-center gap-1.5 text-[11px]'>

                                    {/* 수정 ⑥ 행사 카테고리 */}
                                    {item.codename && (
                                        <span className='rounded-md bg-slate-100 px-1.5 py-0.5 text-slate-600'>
                                            {item.codename}
                                        </span>
                                    )}

                                    {/* 수정 ⑦ 문의 전화번호 */}
                                    {item.inquiry && (
                                        <span className='rounded-md bg-slate-100 px-1.5 py-0.5 text-slate-600'>
                                            {item.inquiry}
                                        </span>
                                    )}

                                </div>
                            </div>

                            <span>0.{idx}km</span>
                        </li>
                    ))}
                </ul>
            </aside>
        </div>
    )
}

export default MapPage
