import React from 'react'


  const brandInfo = [
  { key: 'Founded', value: '2012' },
  { key: 'Graduates', value: '40K+' },
  { key: 'Partner Companies', value: '50+' },
  { key: 'Branches', value: '5' },
  { key: 'Diplomas Available', value: '20' },
]
export default function AuthStatic() {

return (
  <>
    <h1 className="text-main font-extrabold text-3xl mt-3 mb-1">
      Route Posts
    </h1>

    <p className="text-[22px] font-semibold">
      Connect with friends and the world around you on Route Posts.
    </p>

    <div className="bg-white border rounded-2xl border-slate-200 shadow-sm my-5 shadow-main p-4">
      <h2 className="text-sm text-main tracking-wider font-bold uppercase">
        About Route Academy
      </h2>

      <p className="font-bold text-base my-3">
        Egypt's Leading IT Training Center Since 2012
      </p>

      <p className="text-sm text-slate-500 mb-3">
        Route Academy is the premier IT training center in Egypt,
        established in 2012. We specialize in delivering high-quality
        training courses in programming, web development, and application
        development. We've identified the unique challenges people may
        face when learning new technology and made efforts to provide
        strategies to overcome them
      </p>

      <div className="grid md:grid-cols-3 gap-3">
        {brandInfo.map(element => {
          return (
            <>
              <div className="border bg-[#f2f6ff] border-blue-300 rounded-2xl p-3">
                <p className="text-main font-semibold text-[18px]">
                  {element.value}
                </p>

                <span className="uppercase -mt-5 text-slate-500 text-[12px] font-semibold">
                  {element.key}
                </span>
              </div>
            </>
          )
        })}
      </div>
    </div>
  </>
)
}
