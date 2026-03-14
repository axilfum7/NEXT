import Link from "next/link"

const Header = () => {
  return (
    <header className='p-5 bg-black flex justify-center gap-5'>
        <Link className='font-bold text-white' href={"/"}>Home</Link>
        <Link className='font-bold text-white' href={"/products"}>Products</Link>
    </header>
  )
}

export default Header