# Database transaction handle cheyyan import cheyyunnu.
from django.db import transaction

# Database il records count cheyyan Count import cheyyunnu.
from django.db.models import Count

# Database il ninn specific object retrieve cheyyan.
from django.shortcuts import get_object_or_404

# Current date retrieve cheyyan.
from datetime import date

# Django REST Framework il required classes import cheyyunnu.
from rest_framework import viewsets, generics, status

# Custom API endpoints create cheyyan action import cheyyunnu.
from rest_framework.decorators import action

# JSON, form data, multipart data accept cheyyan parsers.
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser

# API access permissions control cheyyan.
from rest_framework.permissions import AllowAny, IsAdminUser, IsAuthenticated

# API response return cheyyan.
from rest_framework.response import Response

# Custom validation error show cheyyan.
from rest_framework.exceptions import ValidationError

# JWT login serializer import cheyyunnu.
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

# JWT login view import cheyyunnu.
from rest_framework_simplejwt.views import TokenObtainPairView

# Models import cheyyunnu.
from .models import Category, Author, Book, Member, Borrow

# Pagination classes import cheyyunnu.
from .pagination import (
    CategoryPagination,
    AuthorPagination,
    BookPagination,
    BorrowPagination,
    MemberPagination
)

# Required serializers import cheyyunnu.
from .serializers import (
    CategorySerializer,
    AuthorSerializer,
    BookSerializer,
    MemberSerializer,
    MemberSelfSerializer,
    MemberSelfCreateSerializer,
    BorrowSerializer,
    RegisterSerializer,
    ProfileSerializer
)


# ---------------- CATEGORY ----------------

class CategoryViewSet(viewsets.ModelViewSet):

    # Database il ulla ella categories retrieve cheyyunnu.
    queryset = Category.objects.all().order_by("id")

    # Category data serialize cheyyan CategorySerializer use cheyyunnu.
    serializer_class = CategorySerializer

    # Category list 5 records veetham display cheyyunnu.
    pagination_class = CategoryPagination

    # JSON, form data, multipart data accept cheyyunnu.
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    # Permission checking. Controls who can access each API action.
    def get_permissions(self):

        # Category listum detailum login cheythavarkku kaanam.
        # list ella categories retrieve cheyyan use cheyyunnu.
        # retrieve specific category details retrieve cheyyan use cheyyunnu.
        if self.action in ["list", "retrieve"]:
            return [IsAuthenticated()]

        # Category create, update, delete admin mathram cheyyam.
        return [IsAdminUser()]


# ---------------- AUTHOR ----------------

class AuthorViewSet(viewsets.ModelViewSet):

    # Database il ulla authors retrieve cheyyunnu.
    queryset = Author.objects.all().order_by("id")

    # Author data serialize cheyyan AuthorSerializer use cheyyunnu.
    serializer_class = AuthorSerializer

    # Oru page il 5 authors display cheyyunnu.
    pagination_class = AuthorPagination

    # Different data formats accept cheyyunnu.
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def get_permissions(self):

        # Author listum detailum login cheythavarkku kaanam.
        if self.action in ["list", "retrieve"]:
            return [IsAuthenticated()]

        # Author create, update, delete admin mathram cheyyam.
        return [IsAdminUser()]


# ---------------- BOOK ----------------

class BookViewSet(viewsets.ModelViewSet):

    # Ella books-um ID order-il retrieve cheyyunnu.
    queryset = Book.objects.all().order_by("id")

    # Book data serialize cheyyan BookSerializer use cheyyunnu.
    serializer_class = BookSerializer

    # Oru page-il 5 books display cheyyunnu.
    pagination_class = BookPagination

    # JSON, form data, multipart data accept cheyyunnu.
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def get_permissions(self):

        # Book listum detailum login cheythavarkku kaanam.
        if self.action in ["list", "retrieve"]:
            return [IsAuthenticated()]

        # Book stats admin mathram access cheyyam.
        if self.action == "stats":
            return [IsAdminUser()]

        # Book create, update, delete admin mathram cheyyam.
        return [IsAdminUser()]

    # @action: ViewSet inullil custom API endpoint create cheyyan use cheyyunnu.
    # Custom Endpoint - nammalude requirement anusarich create cheyyunna additional API URL aanu.
    # detail=False: Oru individual object alla, entire collection ne target cheyyunnu.
    # methods=["get"]: Database il ninn data retrieve cheyyan GET method allow cheyyunnu.
    # def stats(self, request): Admin dashboard statistics retrieve cheyyan stats() function define cheyyunnu.
    # self: Current ViewSet object-ne represent cheyyunnu.
    # request: Client-il ninn varunna API request contain cheyyunnu.
    @action(detail=False, methods=["get"])
    def stats(self, request):

        # Dashboard il display cheyyenda statistics dictionary.
        data = {

            # Database il total book records count cheyyunnu.
            "total_books": Book.objects.count(),

            # Total categories count cheyyunnu.
            "total_categories": Category.objects.count(),

            # Total authors count cheyyunnu.
            "total_authors": Author.objects.count(),

            # Total members count cheyyunnu.
            "total_members": Member.objects.count(),

            # Stock greater than zero ulla book records count cheyyunnu.
            "available_books": Book.objects.filter(stock__gt=0).count(),

            # Stock zero aaya book records count cheyyunnu.
            "out_of_stock": Book.objects.filter(stock=0).count(),

            # Borrowed status il ulla borrow records count cheyyunnu.
            "borrowed_books": Borrow.objects.filter(
                status="Borrowed"
            ).count(),

            # Returned status il ulla borrow records count cheyyunnu.
            "returned_books": Borrow.objects.filter(
                status="Returned"
            ).count(),

            # Oro category ilum ethra book records undennu count cheyyunnu.
            "by_category": list(
                Book.objects.values("category__name").annotate(
                    count=Count("id")
                )
            ),

            # Latest 5 books retrieve cheythu serializer vazhi JSON aakkunnu.
            "recent": BookSerializer(
                Book.objects.order_by("-id")[:5],
                many=True
            ).data,

            # Latest 5 borrow records retrieve cheyyunnu.
            "recent_borrows": BorrowSerializer(
                Borrow.objects.order_by("-id")[:5],
                many=True
            ).data
        }

        # Dashboard statistics frontend inu return cheyyunnu.
        return Response(data)


# ---------------- MEMBER ----------------

class MemberViewSet(viewsets.ModelViewSet):

    # Ella members um base queryset aayi set cheyyunnu.
    queryset = Member.objects.all()

    # Member data serialize cheyyan MemberSerializer use cheyyunnu.
    serializer_class = MemberSerializer

    # Oru page il 5 members display cheyyunnu.
    pagination_class = MemberPagination

    # Required data formats accept cheyyunnu.
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def get_permissions(self):

        # Own profile access cheyyan login cheythal mathi.
        # Currently execute cheyyunna ViewSet action "me" aano ennu check cheyyunnu.
        # User login cheythittundenkil mathram endpoint access allow cheyyunnu.
        if self.action == "me":
            return [IsAuthenticated()]

        # Baakki member management admin mathram cheyyam.
        return [IsAdminUser()]

    # API request inu eth serializer venamennu decide cheyyunnu.
    def get_serializer_class(self):

        # Own profile endpoint aano ennu check cheyyunnu.
        # Endpoint = API access cheyyanulla URL.
        # Currently login cheytha user ude own profile access cheyyanulla action aanu me.
        if self.action == "me":

            # GET, PATCH requests inu self serializer.
            return MemberSelfSerializer

        # Admin member management-inu normal serializer.
        return MemberSerializer

    # Database il ninnu retrieve cheyyenda records decide cheyyunnu.
    def get_queryset(self):

        # Admin aanenkil ella members um retrieve cheyyam.
        if self.request.user.is_staff:
            return Member.objects.all()

        # Normal user inu swantham profile mathram retrieve cheyyam.
        return Member.objects.filter(user=self.request.user)

    # Normal user inte own member profile manage cheyyanulla action.
    # Profile create cheyyunnath registration time il thanne nadakkunnu.
    @action(
        detail=False,
        methods=["get", "patch"]
    )
    def me(self, request):

        # Current logged in user inte member profile retrieve cheyyunnu.
        member = get_object_or_404(Member, user=request.user)

        # GET request own profile details kaanikkunnu.
        if request.method == "GET":

            # Member details serializer cheyyunnu.
            serializer = MemberSelfSerializer(member)

            # Profile details frontend inu return cheyyunnu.
            return Response(serializer.data)

        # PATCH request existing profile update cheyyunnu.
        if request.method == "PATCH":

            # partial=True koduthath kond ella fields um venda.
            serializer = MemberSelfSerializer(
                member,
                data=request.data,
                partial=True
            )

            # Update data valid aano ennu check cheyyunnu.
            serializer.is_valid(raise_exception=True)

            # Updated profile database il save cheyyunnu.
            serializer.save()

            # Updated details return cheyyunnu.
            return Response(serializer.data)


# ---------------- BORROW ----------------

class BorrowViewSet(viewsets.ModelViewSet):

    # Borrow data serialize cheyyan BorrowSerializer use cheyyunnu.
    serializer_class = BorrowSerializer

    # Oru page-il 5 borrow records display cheyyunnu.
    pagination_class = BorrowPagination

    # Different data formats accept cheyyunnu.
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    # Borrow endpoints access cheyyan login compulsory aanu.
    permission_classes = [IsAuthenticated]

    # Database il ninnu retrieve cheyyenda records decide cheyyunnu.
    def get_queryset(self):

        # Admin aanenkil ella borrow records um kaanam.
        if self.request.user.is_staff:
            return Borrow.objects.all()

        # Normal user inu swantham borrow records mathram kaanam.
        return Borrow.objects.filter(member__user=self.request.user)

    # Book borrow cheyyunna process
    # Database operations ellam successful aakanam.
    # Oru error vannal nadanna database changes ellam rollback cheyyum.
    @transaction.atomic
    def perform_create(self, serializer):

        # Login cheytha user admin aano ennu check cheyyunnu.
        if self.request.user.is_staff:

            # Admin select cheytha member retrieve cheyyunnu.
            member = serializer.validated_data.get("member")

            # Admin member select cheythittillenkil error message display cheyyunnu.
            if member is None:
                raise ValidationError("Please select a member.")

        else:
            # Login cheytha user normal user aanenkil
            # aa user-ude member profile retrieve cheyyunnu.
            member = Member.objects.filter(
                user=self.request.user
            ).first()

            # Member profile illenkil borrowing prevent cheyyunnu.
            if member is None:
                raise ValidationError(
                    "Member profile not found. Please register as a member."
                )

        # Request il select cheytha book retrieve cheyyunnu.
        book = serializer.validated_data["book"]

        # Database il ninnu book retrieve cheyyunnu.
        # select_for_update(): Supported databases il Book record lock cheyyunnu.
        # get(pk=book.pk): Book ID use cheyth aa particular book retrieve cheyyunnu.
        book = Book.objects.select_for_update().get(pk=book.pk)

        # Stock zero aanenkil book borrow cheyyan pattilla.
        if book.stock <= 0:
            raise ValidationError("Book is out of stock.")

        # Book borrow cheyyumbol stock one kurakkunnu.
        book.stock -= 1
        book.save()

        # Borrow record create cheyyunnu.
        # Member, book, status enniva save cheyyunnu.
        serializer.save(member=member, book=book, status="Borrowed")

    # Book return cheyyunna process
    # ViewSet-il custom API endpoint create cheyyunnu.
    # detail=True: Oru particular borrow record-ne target cheyyunnu.
    # methods=["post"]: POST request vazhi book return cheyyan allow cheyyunnu.
    @action(detail=True, methods=["post"])
    # Database operations il error vannal changes ellam rollback cheyyunnu.
    @transaction.atomic
    def return_book(self, request, pk=None):

        # URL il ulla borrow ID use cheythu record retrieve cheyyunnu.
        # get_object() normal user aanenkil own record mathram retrieve cheyyum.
        borrow = self.get_object()

        # Borrow record row lock cheyyunnu.
        borrow = Borrow.objects.select_for_update().get(pk=borrow.pk)

        # Already returned aanenkil veendum return cheyyan pattilla.
        if borrow.status == "Returned":
            raise ValidationError("Book already returned.")

        # Borrow cheytha book retrieve cheyyunnu.
        # select_for_update(): Supported databases il Book record lock cheyyunnu.
        # get(pk=borrow.book_id): Book ID use cheyth aa particular book retrieve cheyyunnu.
        book = Book.objects.select_for_update().get(pk=borrow.book_id)

        # Book return cheyyumbol stock one increase cheyyunnu.
        book.stock += 1
        book.save()

        # Borrow status Returned aayi maattunnu.
        borrow.status = "Returned"

        # Current date return date aayi save cheyyunnu.
        borrow.return_date = date.today()
        borrow.save()

        return Response(
            {"message": "Book returned successfully."},
            status=status.HTTP_200_OK
        )

    # Borrow record edit cheyyunnath disable cheyyunnu.
    def update(self, request, *args, **kwargs):
        return Response(
            {"message": "Borrow record cannot be edited."},
            status=status.HTTP_405_METHOD_NOT_ALLOWED
        )

    # Partial update um disable cheyyunnu.
    def partial_update(self, request, *args, **kwargs):
        return Response(
            {"message": "Borrow record cannot be edited."},
            status=status.HTTP_405_METHOD_NOT_ALLOWED
        )

    # Borrow record delete cheyyunnath disable cheyyunnu.
    def destroy(self, request, *args, **kwargs):
        return Response(
            {"message": "Borrow record cannot be deleted."},
            status=status.HTTP_405_METHOD_NOT_ALLOWED
        )


# ---------------- AUTHENTICATION ----------------

class MyTokenSerializer(TokenObtainPairSerializer):
    # Default JWT serializer inherit cheyth custom login response create cheyyunnu.

    def validate(self, attrs):
        # Login details validate cheyyanulla method aanu.

        # Default JWT validation execute cheyth access, refresh tokens generate cheyyunnu.
        data = super().validate(attrs)

        # Login cheytha user admin allenkil Member profile undo ennu check cheyyunnu.
        if not self.user.is_staff and not Member.objects.filter(
            user=self.user
        ).exists():

            # Member profile illatha normal user login cheyyunnath prevent cheyyunnu.
            raise ValidationError(
                "Only registered members can login."
            )

        # Login response il user admin aano member aano ennu role ayakkunnu.
        data["role"] = "admin" if self.user.is_staff else "member"

        # Login cheytha user ude username response il add cheyyunnu.
        data["username"] = self.user.username

        # Login cheytha user ude email response il add cheyyunnu.
        data["email"] = self.user.email

        # Modified login response return cheyyunnu.
        return data


class LoginView(TokenObtainPairView):

    # Custom JWT serializer use cheyyunnu.
    serializer_class = MyTokenSerializer


# ---------------- REGISTER ----------------

class RegisterView(generics.CreateAPIView):

    # Registration data validate cheyyan RegisterSerializer use cheyyunnu.
    serializer_class = RegisterSerializer

    # Login illatha users inum registration cheyyam.
    permission_classes = [AllowAny]

    def create(self, request, *args, **kwargs):

        # Frontend registration data serializer inu kodukkunnu.
        serializer = self.get_serializer(data=request.data)

        # Registration data valid aano ennu check cheyyunnu.
        serializer.is_valid(raise_exception=True)

        # Valid data database il save cheyyunnu.
        # User um Member profile um serializer create method vazhi create aakum.
        serializer.save()

        return Response(
            {"message": "User registered successfully."},
            status=status.HTTP_201_CREATED
        )


# ---------------- USER PROFILE ----------------

class ProfileView(generics.RetrieveAPIView):

    # Profile details serialize cheyyan ProfileSerializer use cheyyunnu.
    serializer_class = ProfileSerializer

    # Login cheytha users-inu mathram profile access cheyyam.
    permission_classes = [IsAuthenticated]

    def get_object(self):

        # Current logged-in user-inte details return cheyyunnu.
        return self.request.user
