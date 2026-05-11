export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{
        background: "#0b0b12",
        color: "white",
        fontFamily: "Arial",
        margin: 0
      }}>
        {children}
      </body>
    </html>
  )
}
