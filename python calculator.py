#PYTHON_ASSIGNMENT_1(Gerald Msampha)



def basic_calculator():
    """
    Enhanced Calculator Program
    Features:
    - Handles both integers and floats
    - Detailed error messages
    - Operation validation
    - Division by zero prevention
    - Case-insensitive operation input
    - Clean number formatting
    """
    print("Welcome to my python Calculator!\n")
    
    try:
        # Getting and validating first number
        num1_input = input("Enter first number: ").strip()
        num1 = float(num1_input) if '.' in num1_input else int(num1_input)
        
        #validating and getting second number
        num2_input = input("Enter second number: ").strip()
        num2 = float(num2_input) if '.' in num2_input else int(num2_input)
        
        # Getting and validating operation
        operation = input("Enter operation (+, -, *, /): ").strip()
        valid_operations = ['+', '-', '*', '/']
        
        if operation not in valid_operations:
            raise ValueError(f"Invalid operation '{operation}'. Please use: {', '.join(valid_operations)}")
        
        # Perform calculation
        result = None
        if operation == '+':
            result = num1 + num2
        elif operation == '-':
            result = num1 - num2
        elif operation == '*':
            result = num1 * num2
        elif operation == '/':
            if num2 == 0:
                raise ZeroDivisionError("Division by zero is mathematically undefined")
            result = num1 / num2

        # Format numbers as integers if whole numbers
        def format_number(x):
            return int(x) if isinstance(x, float) and x.is_integer() else x
            
        num1_fmt = format_number(num1)
        num2_fmt = format_number(num2)
        result_fmt = format_number(result)
        
        # Display formatted result
        print(f"\nRESULT: {num1_fmt} {operation} {num2_fmt} = {result_fmt}")
    
    except ValueError as ve:
        print(f"\n⛔ INPUT ERROR: {str(ve)}")
        print("Please enter valid numbers (integers or decimals)")
    except ZeroDivisionError as zde:
        print(f"\n❌ MATH ERROR: {str(zde)}")
    except Exception as e:
        print(f"\n⚠️ UNEXPECTED ERROR: {str(e)}")

if __name__ == "__main__":
    basic_calculator()

    
 
