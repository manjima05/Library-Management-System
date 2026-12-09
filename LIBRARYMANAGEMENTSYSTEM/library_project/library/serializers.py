# Django User model import cheyyunnu.
# Registration time il User create cheyyan use cheyyum.
from django.contrib.auth.models import User

# Password strong aano ennu validate cheyyan import cheyyunnu.
from django.contrib.auth.password_validation import validate_password

# User um Member um orumichu save cheyyan transaction import cheyyunnu.
# Randil onnu fail aayal randum database il save aakilla.
from django.db import transaction

# DRF serializers import cheyyunnu.
# Model data JSON aakkanum JSON data model il save cheyyanum use cheyyum.
from rest_framework import serializers

# Email already database il undo ennu check cheyyan use cheyyunnu.
from rest_framework.validators import UniqueValidator

# Nammude project models import cheyyunnu.
from .models import Category, Author, Book, Member, Borrow


# ---------------- Category Serializer ----------------

# Category model data JSON format il convert cheyyanulla serializer.
class CategorySerializer(serializers.ModelSerializer):

    class Meta:
        # Ee serializer Category model umayi connect cheyyunnu.
        model = Category

        # Category model il ulla ella fields um include cheyyunnu.
        fields = '__all__'


# ---------------- Author Serializer ----------------

# Author model data JSON format il convert cheyyanulla serializer.
class AuthorSerializer(serializers.ModelSerializer):

    class Meta:
        # Ee serializer Author model umayi connect cheyyunnu.
        model = Author

        # Author model il ulla ella fields um include cheyyunnu.
        fields = '__all__'


# ---------------- Book Serializer ----------------

# Book model data JSON format il convert cheyyanulla serializer.
class BookSerializer(serializers.ModelSerializer):

    class Meta:
        # Ee serializer Book model umayi connect cheyyunnu.
        model = Book

        # Book model il ulla ella fields um include cheyyunnu.
        fields = '__all__'


# ---------------- Member Serializer (Admin) ----------------

# Admin member details manage cheyyan use cheyyunna serializer.
class MemberSerializer(serializers.ModelSerializer):

    class Meta:
        # Ee serializer Member model umayi connect cheyyunnu.
        model = Member

        # Member model il ulla ella fields um include cheyyunnu.
        fields = '__all__'


# ---------------- Member Self Create Serializer (Normal User) ----------------

# Normal user swantham member profile create cheyyan use cheyyunnu.
class MemberSelfCreateSerializer(serializers.ModelSerializer):

    class Meta:
        # Ee serializer Member model umayi connect cheyyunnu.
        model = Member

        # User-inu create cheyyan pattunna fields mathram include cheyyunnu.
        fields = [
            'id',
            'name',
            'phone_number',
            'email',
            'address',
            'membership_date'
        ]

        # ID um membership date um user manually enter cheyyenda.
        # ID automatic aayi create aakum.
        # Membership date model il auto_now_add use cheyyunnath kond
        # profile create cheyyumbol automatic aayi save aakum.
        read_only_fields = [
            'id',
            'membership_date'
        ]

    # Phone number duplicate aano ennu check cheyyunnu.
    def validate_phone_number(self, value):

        # Same phone number vere member inu already undo ennu check cheyyunnu.
        if Member.objects.filter(phone_number=value).exists():

            # Duplicate aanenkil validation error return cheyyunnu.
            raise serializers.ValidationError(
                "Phone number already exists."
            )

        # Duplicate allenkil entered phone number return cheyyunnu.
        return value

    # Email duplicate aano ennu check cheyyunnu.
    def validate_email(self, value):

        # Same email vere member inu already undo ennu check cheyyunnu.
        if Member.objects.filter(email=value).exists():

            # Duplicate aanenkil validation error return cheyyunnu.
            raise serializers.ValidationError(
                "Member email already exists."
            )

        # Duplicate allenkil email return cheyyunnu.
        return value


# ---------------- Member Self Serializer (Normal User) ----------------

# Normal user swantham member profile view cheyyanum
# update cheyyanum use cheyyunna serializer.
class MemberSelfSerializer(serializers.ModelSerializer):

    class Meta:
        # Ee serializer Member model umayi connect cheyyunnu.
        model = Member

        # User inu kaananum update cheyyanumulla fields.
        fields = [
            'id',
            'name',
            'phone_number',
            'email',
            'address',
            'membership_date'
        ]

        # ID, email, membership date enniva user change cheyyan pattilla.
        read_only_fields = [
            'id',
            'email',
            'membership_date'
        ]

    # Phone number update cheyyumbol duplicate check cheyyunnu.
    def validate_phone_number(self, value):

        # Ippo update cheyyunna current member retrieve cheyyunnu.
        member = self.instance

        # Same phone number vere member inu undo ennu check cheyyunnu.
        # Current member ne exclude cheyyunnu.
        if Member.objects.filter(
            phone_number=value
        ).exclude(pk=member.pk).exists():

            # Vere member use cheyyunna number aanenkil error.
            raise serializers.ValidationError(
                "Phone number already exists."
            )

        # Duplicate allenkil phone number return cheyyunnu.
        return value


# ---------------- Borrow Serializer ----------------

# Book borrowing details JSON format il convert cheyyan use cheyyunnu.
class BorrowSerializer(serializers.ModelSerializer):

    class Meta:
        # Ee serializer Borrow model umayi connect cheyyunnu.
        model = Borrow

        # Borrow model il ulla ella fields um include cheyyunnu.
        fields = '__all__'

        # Ee fields backend automatically manage cheyyunnu.
        read_only_fields = [
            'borrow_date',
            'return_date',
            'status'
        ]

        # Normal user Member ID ayakkenda avashyam illa.
        # Admin Member ID ayakkumbol accept cheyyum.
        extra_kwargs = {
            'member': {'required': False}
        }


# ---------------- Register Serializer (User Registration) ----------------

# Puthiya user registration cheyyanulla serializer.
class RegisterSerializer(serializers.ModelSerializer):

    # Email field define cheyyunnu.
    email = serializers.EmailField(

        # Email compulsory field aanu.
        required=True,

        # User table il same email already undo ennu check cheyyunnu.
        validators=[
            UniqueValidator(
                queryset=User.objects.all()
            )
        ]
    )

    # Password field define cheyyunnu.
    password = serializers.CharField(

        # Password compulsory aanu.
        required=True,

        # Password response il display cheyyilla.
        write_only=True,

        # Django password validation rules apply cheyyunnu.
        validators=[validate_password]
    )

    # Password confirm cheyyanulla field.
    confirm_password = serializers.CharField(

        # Confirm password compulsory aanu.
        required=True,

        # Response il confirm password display cheyyilla.
        write_only=True
    )

    # Member name registration form il ninnu receive cheyyunnu.
    name = serializers.CharField(required=True)

    # Member phone number registration form il ninnu receive cheyyunnu.
    phone_number = serializers.CharField(required=True)

    # Member address registration form il ninnu receive cheyyunnu.
    address = serializers.CharField(required=True)

    class Meta:
        # Registration User model il aanu save cheyyunnath.
        model = User

        # Registration time il user provide cheyyenda fields.
        fields = [
            'username',
            'email',
            'password',
            'confirm_password',
            'name',
            'phone_number',
            'address'
        ]

    # Password um confirm password um same aano ennu check cheyyunnu.
    def validate(self, attrs):

        # Randu password um different aanenkil error.
        if attrs['password'] != attrs['confirm_password']:

            # Confirm password field il validation error return cheyyunnu.
            raise serializers.ValidationError({
                'confirm_password': 'Passwords do not match.'
            })

        # Member table il same email already undo ennu check cheyyunnu.
        if Member.objects.filter(email=attrs['email']).exists():

            # Email already Member use cheyyunnundenkil error.
            raise serializers.ValidationError({
                'email': 'Member email already exists.'
            })

        # Member table il same phone number already undo ennu check cheyyunnu.
        if Member.objects.filter(
            phone_number=attrs['phone_number']
        ).exists():

            # Phone number already use cheyyunnundenkil error.
            raise serializers.ValidationError({
                'phone_number': 'Phone number already exists.'
            })

        # Validation successful aanenkil data return cheyyunnu.
        return attrs

    # User um Member profile um orumichu create cheyyunnu.
    # Transaction use cheyyunnath kond randum successful aavanam.
    @transaction.atomic
    def create(self, validated_data):

        # Member details separate variables il edukkunnu.
        name = validated_data.pop('name')
        phone_number = validated_data.pop('phone_number')
        address = validated_data.pop('address')

        # confirm_password User model il field alla.
        # Athukondu save cheyyunnathinu munpu remove cheyyunnu.
        validated_data.pop('confirm_password')

        # Django create_user use cheythu User create cheyyunnu.
        # Password automatically hash cheythu database il save aakum.
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )

        # Created User-inu linked aayi Member profile create cheyyunnu.
        # models.py il ulla OneToOneField relationship use cheyyunnu.
        Member.objects.create(
            user=user,
            name=name,
            phone_number=phone_number,
            email=user.email,
            address=address
        )

        # Created User return cheyyunnu.
        return user


# ---------------- Profile Serializer ----------------

# Logged in user inte profile details display cheyyan use cheyyunnu.
class ProfileSerializer(serializers.ModelSerializer):

    # User model um Member model um OneToOne relationship aanu.
    # Related member profile read-only aayi display cheyyunnu.
    member_profile = MemberSelfSerializer(read_only=True)

    class Meta:
        # Ee serializer Django User model umayi connect cheyyunnu.
        model = User

        # Profile response il display cheyyenda fields.
        fields = [
            'id',
            'username',
            'email',
            'member_profile'
        ]
