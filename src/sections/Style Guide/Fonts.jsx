import React from 'react'
import Heading from '../../components/Heading'
import Paragraph from '../../components/Paragraph'
import StyleGuideCard from '../../components/StyleGuideCard'
import { typographyData } from '../../data/fontsData'

const Fonts = () => {
  return (
    <div
      id="fonts"
      className='w-full min-h-screen px-4 sm:px-6 lg:px-7 py-8 sm:py-10 flex flex-col gap-6 mb-16 sm:mb-20'
    >

      <Heading>
        Fonts
      </Heading>

      <Paragraph>
        The word font refers to a set of printable or displayable typography or text characters in a specific style and size. Font styles are used in both print and digital text.
      </Paragraph>

      <div className="w-full flex flex-col gap-6 sm:gap-8">

        {/* FONT WEIGHT CARD */}
        <StyleGuideCard>

          <div className="flex flex-col">

            <h1 className="text-[36px] sm:text-[48px] font-semibold">
              Aa
            </h1>

            <div className="flex flex-col gap-2">

              <h2 className="text-[14px] sm:text-[16px] font-semibold">
                700 Bold Text
              </h2>

              <h2 className="text-[14px] sm:text-[16px] font-light">
                300 Light Text
              </h2>

            </div>

          </div>

        </StyleGuideCard>

        {/* TYPOGRAPHY MAPPING */}
        {typographyData.map((item) => (
          <StyleGuideCard key={item.id}>

            <div className="flex flex-col gap-4">

              <h1 className={`${item.className} break-words`}>
                {item.title}
              </h1>

              <p className="text-[14px] sm:text-[16px]">
                {item.size}
              </p>

            </div>

          </StyleGuideCard>
        ))}

        {/* PARAGRAPH CARD */}
        <StyleGuideCard>

          <div className="flex flex-col gap-4">

            <Paragraph>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere.
            </Paragraph>

            <h3 className="text-[14px] sm:text-[16px]">
              Normal Paragraph
            </h3>

          </div>

        </StyleGuideCard>

      </div>

    </div>
  )
}

export default Fonts