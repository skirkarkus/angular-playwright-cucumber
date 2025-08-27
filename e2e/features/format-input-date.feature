Feature: Automatically insert a valid Given date
  Users tend to insert dates that are invalid

  Scenario Outline: Is the date typed valid
    Given Date typed : "<date>"
    When I ask for a formatted date
    Then I should be told "<answer>"
  Examples:
  | date       | answer      |
  | 10101990   | 10/10/1990  |
  | 12102010   | 12/10/2010  |
  | 08102012   | 08/10/2012  |
