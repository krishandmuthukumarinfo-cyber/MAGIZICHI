package shop;

import java.lang.reflect.Field;

public class Injector {

    public static Car diService() throws Exception {

        // Car object
        Car car = Car.class.getDeclaredConstructor().newInstance();

        // Engine variable
        Field variable = Car.class.getDeclaredField("engine");

        // Annotation check
        if (variable.isAnnotationPresent(Krishand.class)) {

            // Engine object
            Engine eng = Engine.class.getDeclaredConstructor().newInstance();

            // Private access
            variable.setAccessible(true);

            // Inject object
            variable.set(car, eng);
        }

        return car;
    }
}