from django.db import models
from django.contrib.auth.models import User


# Category Model
class Category(models.Model):

    name = models.CharField(max_length=100)
    description = models.TextField()

    def __str__(self):
        return self.name


# Author Model
class Author(models.Model):

    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    country = models.CharField(max_length=100)

    def __str__(self):
        return self.name


# Book Model
class Book(models.Model):

    title = models.CharField(max_length=200)
    isbn = models.CharField(max_length=20, unique=True)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    published_date = models.DateField()
    stock = models.PositiveIntegerField()

    category = models.ForeignKey(
        Category,
        on_delete=models.CASCADE
    )

    author = models.ForeignKey(
        Author,
        on_delete=models.CASCADE
    )

    def __str__(self):
        return self.title


# Member Model
class Member(models.Model):

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name='member_profile'
    )

    name = models.CharField(max_length=100)
    phone_number = models.CharField(max_length=15, unique=True)
    email = models.EmailField(unique=True)
    address = models.TextField()
    membership_date = models.DateField(auto_now_add=True)

    def __str__(self):
        return self.name


# Borrow Model
class Borrow(models.Model):

    member = models.ForeignKey(
        Member,
        on_delete=models.CASCADE,
        related_name='borrow_records'
    )

    book = models.ForeignKey(
        Book,
        on_delete=models.CASCADE,
        related_name='borrow_records'
    )

    borrow_date = models.DateField(auto_now_add=True)
    return_date = models.DateField(null=True, blank=True)

    status = models.CharField(
        max_length=20,
        choices=[
            ('Borrowed', 'Borrowed'),
            ('Returned', 'Returned')
        ],
        default='Borrowed'
    )

    def __str__(self):
        return self.member.name
