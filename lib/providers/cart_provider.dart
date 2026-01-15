
import 'package:flutter/foundation.dart';
import 'package:petnest/models/product.dart';

class CartProvider with ChangeNotifier {
  final List<CartItem> _items = [];

  List<CartItem> get items => _items;

  int get itemCount {
    return _items.fold(0, (sum, item) => sum + item.quantity);
  }

  double get totalAmount {
    return _items.fold(0.0, (sum, item) => sum + item.price * item.quantity);
  }

  void addToCart(Product product) {
    int index = _items.indexWhere((item) => item.id == product.id);
    if (index != -1) {
      _items[index].quantity++;
    } else {
      _items.add(CartItem(
        id: product.id,
        name: product.name,
        price: product.price,
        category: product.category,
        image: product.image,
        weight: product.weight,
        quantity: 1,
      ));
    }
    notifyListeners();
  }

  void updateQuantity(int productId, int newQuantity) {
    int index = _items.indexWhere((item) => item.id == productId);
    if (index != -1) {
      if (newQuantity > 0) {
        _items[index].quantity = newQuantity;
      } else {
        _items.removeAt(index);
      }
      notifyListeners();
    }
  }

  void clearCart() {
    _items.clear();
    notifyListeners();
  }
}
