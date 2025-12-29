import {
  AvatarsList,
  CardComponent,
  CustomChart,
  CustomTable,
  Header,
  StyledH2,
  StyledH3,
  StyledSpan,
} from '@/components'
import { Container, Grid } from '@mui/material'

//hooks
import { useGet } from '@/hooks'

//utils
import { currencyConverter, highlightTextConverter } from '@/utils'

//types
import type { HighlightData, StarsData, NewsData, CustomChartProps  } from '@/types'

function Home() {
  const {
   data: highlightsData,
   loading: highlightsLoading,
   error: highlightError,
  } = useGet<HighlightData[]>('sales/highlights')

  const {
    data: salesMonthData,
    loading: salesMonthLoading,
    error: salesMonthError,
  } = useGet<CustomChartProps >('sales/month')

   const {
     data: salesStarsData,
     loading: salesStarsLoading,
     error: salesStarsError,
   } = useGet<StarsData[]>('sales/stars')

   const {
     data: newsData,
     loading: newsLoading,
     error: newsError,
   } = useGet<NewsData[]>('news')

   const {
     data: salesYearData,
     loading: salesYearLoading,
     error: salesYearError,
   } = useGet<CustomChartProps>('sales/year')


  return (
    <>
      <Header />
      <Container className='mb-2' maxWidth="lg">
        <Grid container spacing={4}>
          {!highlightError && (
            <>
              <Grid size={{ xs: 12, md: 4 }}>
                <CardComponent
                  className={
                    highlightsLoading
                      ? 'skeleton-loading skeleton-loading-mh1'
                      : ''
                  }
                >
                  {!highlightsLoading && highlightsData && (
                    <>
                      <StyledH2 className="mb-1">
                        Total de vendas no mês
                      </StyledH2>
                      <StyledH3 className="mb-1" size={40} lineheight={40}>
                        {currencyConverter(highlightsData[0].value)}
                      </StyledH3>
                      <StyledSpan>{highlightsData[0].subtitle}</StyledSpan>
                    </>
                  )}
                </CardComponent>
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <CardComponent
                  className={
                    highlightsLoading
                      ? highlightsData?.[1]?.subtitle ?? 'skeleton-loading skeleton-loading-mh1'
                      : 'skeleton-loading skeleton-loading-mh1'
                  }
                >
                  {!highlightsLoading && highlightsData && (
                    <>
                      <StyledH2 className="mb-1" color="white">
                        Meta do mês
                      </StyledH2>
                      <StyledH3 className="mb-1" size={40} lineheight={40}>
                        {currencyConverter(highlightsData[1].value)}
                      </StyledH3>
                      <StyledSpan color="white">
                        {highlightTextConverter(highlightsData[1].subtitle)}
                      </StyledSpan>
                    </>
                  )}
                </CardComponent>
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <CardComponent
                  className={
                    highlightsLoading
                      ? 'skeleton-loading skeleton-loading-mh1'
                      : ''
                  }
                >
                  {!highlightsLoading && highlightsData && (
                    <>
                      <StyledH2 className="mb-1">Leads contactados</StyledH2>
                      <StyledH3 className="mb-1" size={40} lineheight={40}>
                        {currencyConverter(highlightsData[2].value)}
                      </StyledH3>
                      <StyledSpan>{highlightsData[2].subtitle}</StyledSpan>
                    </>
                  )}
                </CardComponent>
              </Grid>
            </>
          )}
          <Grid size={{ xs: 12, md: 4 }}>
            <CardComponent>
              <StyledH2 className="mb-1">Total de vendas no mês</StyledH2>
            </CardComponent>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <CardComponent>
              <StyledH2 className="mb-1">Meta do mês</StyledH2>
            </CardComponent>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <CardComponent>
              <StyledH2 className="mb-1">Leads contactados</StyledH2>
            </CardComponent>
          </Grid>
          <Grid size={{ xs: 12, md: 7 }}>
            {!salesMonthError && (
              <CardComponent className={salesMonthLoading ? 'skeleton-loading skeleton-loading-mh2' : ''}  >
                {
                  !salesMonthLoading && salesMonthData && (
                    <>
                      <StyledH2 className="mb-1">Valor de vendas no mês</StyledH2>
                <CustomChart
                  labels={salesMonthData.labels}
                  data={salesMonthData.data}
                  type={salesMonthData.type}
                /> 
                    </>
                  )}
                
              </CardComponent>
            )}
          </Grid>
          <Grid size={{ xs: 12, md: 5 }}>
            {!salesStarsError && (
              <CardComponent className={salesStarsLoading ? 'skeleton-loading skeleton-loading-mh2' : ''} >
                {
                  !salesStarsLoading && salesStarsData && (
                    <>  
                      <StyledH2 className="mb-1">Maiores vendedores do mês</StyledH2>
                      <AvatarsList listData={ 
                        salesStarsData.map((star) => ({
                          avatar: '/dnc-avatar.svg',
                          name: star.name,
                          subtitle: currencyConverter(star.value),
                        }))
                      } />
                    </>
                  )}
              </CardComponent>
            )}
          </Grid>
          <Grid size={{ xs: 12, md: 5 }}>
            {
              !newsError && (
                <CardComponent className={newsLoading ? 'skeleton-loading skeleton-loading-mh2' : ''} >
                  {!newsLoading && newsData && (
                <>
                <StyledH2 className="mb-1">Notícias relevantes</StyledH2>
              <CustomTable
                headers={['Título', 'Horário']}
                rows={newsData.map((news) => [
                  <a className='ellipsis-sm' href={news.link} target='_blank'>
                    {news.title}
                  </a>,
                  <a href={news.link} target='_blank'>
                    {news.date}
                  </a>,
                ])}
              />
                </>
                  )} 
              
            </CardComponent>
              )
            }
            
          </Grid>
          <Grid size={{ xs: 12, md: 7 }}>
            {!salesYearError && (
              <CardComponent className={salesYearLoading ? 'skeleton-loading skeleton-loading-mh2' : ''}  >
                {
                  !salesYearLoading && salesYearData && (
                    <>
                      <StyledH2 className="mb-1">Valor de vendas por mês</StyledH2>
                <CustomChart
                  labels={salesYearData.labels}
                  data={salesYearData.data}
                  type={salesYearData.type}
                /> 
                    </>
                  )}
              </CardComponent>
            )}
          </Grid>
        </Grid>
      </Container>
    </>
  )
}

export default Home
