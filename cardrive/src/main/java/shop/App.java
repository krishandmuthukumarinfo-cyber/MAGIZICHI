package shop;

public class App {
    public static void main(String[] args) {
        Car car = Injector.diService();
        car.drive();
    }
}
