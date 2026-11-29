import Image from "next/image";

export default function Footer() {
  return (
    <div className="items-center md:w-[45%] font-normal mx-auto text-xs">
      <p className="text-center text-xs mx-auto font-medium">
        <span className="font-medium">
          <span className="underline">Privacy Statement</span> |{" "}
          <span className="underline">
            Privacy Notice For California Residents
          </span>
        </span>
        <br></br>
        <br></br>
        <Image
          src="/image-copy-4.png"
          alt="Logo"
          width={160}
          height={80}
          className="rounded-md object-contain mx-auto"
        />
        <br></br>
        <br></br>© 2025 Powered by BM Technologies, Inc., a wholly owned
        subsidiary of First Carolina Bank, Member FDIC and Equal Housing Lender.
        All Rights Reserved.
        <br></br>
        <br></br>
        BankMobile banking products and banking services are provided by First
        Carolina Bank, Member FDIC & Equal Housing Lender. The BankMobile Debit
        Mastercard® card is issued and administered by First Carolina Bank
        pursuant to license from Mastercard International Incorporated.
        Mastercard and the Mastercard brand mark are registered trademarks of
        Mastercard International Incorporated. All other names and logos are
        owned by their respective owners.
        <br></br>
        <br></br>
        BM Technologies, Inc., 171 North Winstead Avenue, Rocky Mount, NC 27804
      </p>
    </div>
  );
}
