// Crear módulo principal
var app = angular.module('tiendaApp', []);

// Crear controlador principal
app.controller('controladorTienda', function($scope, $http) {

    // Arreglo de productos
    $scope.productos = [];

    // Arreglo de categorías
    $scope.categorias = [];

    // Categoría seleccionada
    $scope.categoriaSeleccionada = "";

    // Texto de búsqueda
    $scope.textoBusqueda = "";

    // Producto seleccionado
    $scope.productoSeleccionado = {};

    // Arreglo del carrito
    $scope.carrito = [];

    // Total del carrito
    $scope.totalCarrito = 0;

    // Función para filtrar categorías exactas
    $scope.filtrarCategoria = function(producto) {

        // Mostrar todos si no hay categoría seleccionada
        if ($scope.categoriaSeleccionada === "") {

            return true;

        }

        // Comparar categoría exacta
        return producto.category === $scope.categoriaSeleccionada;

    };

    // Obtener carrito guardado
    let carritoGuardado = localStorage.getItem("carrito");

    // Verificar si existe información guardada
    if (carritoGuardado) {

        // Convertir texto a arreglo
        $scope.carrito = JSON.parse(carritoGuardado);

        // Calcular total nuevamente
        $scope.carrito.forEach(function(producto) {

            $scope.totalCarrito += producto.price;

        });

    }

    // Consumir API
    $http.get('https://fakestoreapi.com/products')

        .then(function(respuesta) {

            // Guardar productos
            $scope.productos = respuesta.data;

            // Obtener categorías únicas
            $scope.productos.forEach(function(producto) {

                // Verificar si la categoría ya existe
                if (!$scope.categorias.includes(producto.category)) {

                    // Agregar categoría
                    $scope.categorias.push(producto.category);

                }

            });

            console.log($scope.productos);

        })

        .catch(function(error) {

            console.log("Error al obtener productos");

        });

    // Mostrar detalles del producto
    $scope.mostrarDetalles = function(producto) {

        // Guardar producto seleccionado
        $scope.productoSeleccionado = producto;

        // Abrir modal
        $('#modalDetalles').modal('show');

    };

    // Agregar producto al carrito
    $scope.agregarCarrito = function(producto) {

        // Agregar producto al carrito
        $scope.carrito.push(producto);

        // Calcular total
        $scope.totalCarrito += producto.price;

        // Guardar carrito en localStorage
        localStorage.setItem(
            "carrito",
            JSON.stringify($scope.carrito)
        );

        // Cerrar modal
        $('#modalDetalles').modal('hide');

        // Mostrar mensaje
        alert("Producto agregado al carrito");

    };

    // Función para pagar
    $scope.pagar = function() {

        // Mostrar mensaje
        alert("Pago realizado con éxito");

        // Vaciar carrito
        $scope.carrito = [];

        // Reiniciar total
        $scope.totalCarrito = 0;

        // Eliminar carrito guardado
        localStorage.removeItem("carrito");

        // Cerrar modal
        $('#modalCarrito').modal('hide');

    };

});