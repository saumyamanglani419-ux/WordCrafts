import React from 'react'
import Heading from '../../components/Heading'
import Paragraph from "../../components/Paragraph"
import { colorsData } from '../../data/ColorInfo'

const Colors = () => {
  return (
    <div
      id="colors"
      className='w-full h-fit px-4 sm:px-6 lg:px-7 py-8 sm:py-10 mt-10 sm:mt-16 lg:mt-20 flex flex-col gap-6 mb-16 sm:mb-20'
    >

      <Heading>
        Colors
      </Heading>

      <Paragraph>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere.
      </Paragraph>

      <div className="w-full flex justify-center sm:justify-start gap-6 sm:gap-8 flex-wrap">

        {colorsData.map((item) => (
          <div
            key={item.id}
            className="w-full sm:w-[280px] lg:w-[235px] rounded-xl overflow-hidden bg-[#F3F3F3]"
          >

            {/* TOP COLOR DIV */}
            <div
              className="w-full h-32 sm:h-40"
              style={{ backgroundColor: item.bgColor }}
            ></div>

            {/* BOTTOM CONTENT */}
            <div className="p-5 sm:p-6">

              <Paragraph>
                {item.title}
              </Paragraph>

              <p className="text-[18px] sm:text-[20px]">
                {item.color}
              </p>

            </div>

          </div>
        ))}

      </div>

    </div>
  )
}

export default Colors