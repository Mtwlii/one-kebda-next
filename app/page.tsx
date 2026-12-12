import { CartBar } from '@/components/cart-bar';
import { CartSheet } from '@/components/cart-sheet';
import { CategoryNav } from '@/components/category-nav';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { ItemPicker } from '@/components/item-picker';
import { MenuBoard } from '@/components/menu-board';
import { OrderProvider } from '@/components/order-provider';
import { Toast } from '@/components/toast';

export default function HomePage() {
  return (
    <OrderProvider>
      <Header />
      <CategoryNav />
      <MenuBoard />
      <Footer />
      <CartBar />
      <CartSheet />
      <ItemPicker />
      <Toast />
    </OrderProvider>
  );
}
