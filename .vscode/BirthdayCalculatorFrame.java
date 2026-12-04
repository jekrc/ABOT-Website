import javax.swing.*;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;
import java.time.LocalDate;
import java.time.Period;

public class BirthdayCalculatorFrame extends JFrame {
    private JComboBox<String> monthComboBox;
    private JTextField dayTextField;
    private JTextField yearTextField;
    private JTextField dobOutputTextField;
    private JTextField ageTextField;
    private JButton okButton;

    public BirthdayCalculatorFrame() {
        // Frame Settings
        setTitle("What's your Birthday?");
        setSize(420, 280);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setLocationRelativeTo(null);
        setLayout(null);

        // Month Label & ComboBox (January - June only)
        JLabel monthLabel = new JLabel("Month:");
        monthLabel.setBounds(20, 30, 50, 25);
        add(monthLabel);

        String[] months = {"January", "February", "March", "April", "May", "June"};
        monthComboBox = new JComboBox<>(months);
        monthComboBox.setBounds(70, 30, 110, 25);
        add(monthComboBox);

        // Day Label & TextField
        JLabel dayLabel = new JLabel("Day:");
        dayLabel.setBounds(190, 30, 35, 25);
        add(dayLabel);

        dayTextField = new JTextField();
        dayTextField.setBounds(225, 30, 45, 25);
        add(dayTextField);

        // Year Label & TextField
        JLabel yearLabel = new JLabel("Year:");
        yearLabel.setBounds(280, 30, 35, 25);
        add(yearLabel);

        yearTextField = new JTextField();
        yearTextField.setBounds(315, 30, 65, 25);
        add(yearTextField);

        // MM / DD / YYYY Output Label & TextField (Non-editable)
        JLabel dobLabel = new JLabel("MM / DD / YYYY");
        dobLabel.setBounds(20, 80, 100, 25);
        add(dobLabel);

        dobOutputTextField = new JTextField();
        dobOutputTextField.setBounds(120, 80, 150, 25);
        dobOutputTextField.setEditable(false); // Must not be editable
        add(dobOutputTextField);

        // Age Label & TextField (Non-editable)
        JLabel ageLabel = new JLabel("Age:");
        ageLabel.setBounds(285, 80, 30, 25);
        add(ageLabel);

        ageTextField = new JTextField();
        ageTextField.setBounds(315, 80, 65, 25);
        ageTextField.setEditable(false); // Must not be editable
        add(ageTextField);

        // OK Button
        okButton = new JButton("OK");
        okButton.setBounds(150, 130, 100, 30);
        add(okButton);

        // Action Listener for OK Button
        okButton.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                calculateBirthdayAndAge();
            }
        });
    }

    private void calculateBirthdayAndAge() {
        try {
            // Validate and parse Day and Year using try...catch
            String dayText = dayTextField.getText().trim();
            String yearText = yearTextField.getText().trim();

            if (dayText.isEmpty() || yearText.isEmpty()) {
                throw new NumberFormatException("Fields cannot be empty.");
            }

            int day = Integer.parseInt(dayText);
            int year = Integer.parseInt(yearText);

            // Get selected month index (0 for January, 5 for June) + 1 for numerical month
            int monthIndex = monthComboBox.getSelectedIndex() + 1;

            // Basic validation for reasonable calendar bounds
            if (year < 1900 || year > LocalDate.now().getYear()) {
                JOptionPane.showMessageDialog(this, "Please enter a valid year.", "Invalid Year", JOptionPane.ERROR_MESSAGE);
                return;
            }

            // Check days in month constraints (January to June)
            int maxDays = 31;
            if (monthIndex == 2) {
                // February check for leap year
                boolean isLeap = (year % 4 == 0 && year % 100 != 0) || (year % 400 == 0);
                maxDays = isLeap ? 29 : 28;
            } else if (monthIndex == 4 || monthIndex == 6) {
                // April, June have 30 days
                maxDays = 30;
            }

            if (day < 1 || day > maxDays) {
                JOptionPane.showMessageDialog(this, "Invalid day for the selected month (Max is " + maxDays + ").", "Invalid Day", JOptionPane.ERROR_MESSAGE);
                return;
            }

            // Format date components with leading zeros if necessary
            String formattedMonth = String.format("%02d", monthIndex);
            String formattedDay = String.format("%02d", day);

            // Output in MM / DD / YYYY format
            String dobFormatted = formattedMonth + " / " + formattedDay + " / " + year;
            dobOutputTextField.setText(dobFormatted);

            // Calculate Age based on month and year
            LocalDate birthDate = LocalDate.of(year, monthIndex, day);
            LocalDate currentDate = LocalDate.now();

            if (birthDate.isAfter(currentDate)) {
                JOptionPane.showMessageDialog(this, "Birthdate cannot be in the future.", "Invalid Date", JOptionPane.ERROR_MESSAGE);
                dobOutputTextField.setText("");
                return;
            }

            Period period = Period.between(birthDate, currentDate);
            ageTextField.setText(String.valueOf(period.getYears()));

        } catch (NumberFormatException ex) {
            JOptionPane.showMessageDialog(
                    this, 
                    "Invalid input! Please enter numbers for day and year.", 
                    "Input Error", 
                    JOptionPane.ERROR_MESSAGE
            );
            dayTextField.requestFocus();
        }
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(new Runnable() {
            @Override
            public void run() {
                new BirthdayCalculatorFrame().setVisible(true);
            }
        });
    }
}