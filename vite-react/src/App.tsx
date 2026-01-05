export default function App() {
  return (
    <>
      { /* &&연산자를 사용한 테스트 */}
      {/* // 잘못된 주석 */}
      <div>{10 > 20 && <h1 style={{ color: 'black', backgroundColor: 'yellow' }}>10이 20보다 크다</h1>}</div>
      <div>{10 < 20 && <h1 style={{ color: 'pink', backgroundColor: 'white' }}>10이 20보다 크다</h1>}</div>
    </>
  )
}
