# A fixed resultant difference can be completed from five CRT anchors

This is an additional strict arithmetic cut of the [opposite octagon
matchings](crt-partial-transpose-octagons.md). It does not prove that a
generic off-diagonal has its resultant difference on a short list.

Let \(A\subset[1,M]\), \(n\asymp\sqrt M\), and \(P\) be a fixed integral
cubic. Use the original signed equality \(\sum_i P(x_i)=\sum_i P(y_i)\)
and the three-prime matchings with \(p\asymp n^a,q\asymp n^b,r\asymp n^c\).
Assume \(a>b+c>0\), \(a+2b+2c<1\). Put \(R=pqr\), \(s=a+b+c\).
The partial-transpose proof and its trim work for this fixed \(P\):
its nonzero binary differences are divisor-sized and CRT gauges do
not require special coefficients. We may discard finitely many head
roots so that \(P\) is injective and \(3\alpha(x+y)+2\beta\ne0\) for
all actual roots, where \(P(X)=\alpha X^3+\beta X^2+\gamma X+\zeta\).

Hide \(x=x_0,y=y_0,z=y_3\), leaving actual anchors
\(x_1,y_1,x_2,y_2,x_3\). Define
\[
 W=P(x_1)-P(y_1)+P(x_2)-P(y_2)+P(x_3).
\]
The cubic identity is \(P(x)-P(z)=P(y)-W\).
Orient the two comparable blocks as
\(B=(x,x_2;y_1,z)\) and \(B'=(y,y_2;x_1,x_3)\).

## 1. Removing the reducible anchor polynomial

If \(P(Y)-W\) has a rational root \(\xi\), its denominator divides
\(|\alpha|\) and its real height is \(O_P(M)\).
Expose only \(x_1,y_1,x_2,x_3\) first; they already determine the
entire CRT cell of \(y_2\). Then
\[
 P(\xi)+P(y_2)=U:=P(x_1)-P(y_1)+P(x_2)+P(x_3).
\]
In depressed coordinates \(w=3\alpha X+\beta\) this becomes
\(\tilde P(w_\xi)+\tilde P(w_{y_2})=U_0\), with
\(\tilde P(w)=w^3+k w\) and \(U_0=27\alpha^2 U-2C_P\) for the fixed
constant \(C_P\) in \(27\alpha^2 P(X)=\tilde P(3\alpha X+\beta)+C_P\).
When \(U_0\ne0\), clear the fixed denominators by scaling both
\(w\)'s by \(|\alpha|\). Their nonzero sum divides the resulting fixed
integer, and then determines their product. Thus there are
\(O_{P,\eta}(M^\eta)\) choices of \(y_2\), together with \(\xi\).
This works even when \(\xi\) is not an actual root or is negative.

If \(U_0=0\), the equality fixes \(U\) to a constant. Since
\(x_1\equiv y_1\pmod p\), the relation imposes
\(P(a_2)+P(a_3)\equiv U\bmod p\) on their occupied \(p\)-rows.
With \(p\nmid\alpha\), this leaves at most three \(a_3\) modulo \(p\)
per \(a_2\), saving a whole \(p\) choice. If the fixed value of \(U\)
is not integral the branch is empty.

After the first five roots, \(z=y_3\) is in a specified cell
modulo \(pr\); choose it in at most \(D_{pr}\) ways and finish
\(x,y\) by their prescribed nonzero \(P\)-difference. The number
of choices for the first five roots is at most
\(p^3q^3r^4D_R^5\) before one of the indicated savings; the cap
\(D_R\ll n^{1-s+O(\delta)}\) is allowed by the ordinary alias
average. With \(D_{pr}\ll n^{1-a-c+O(\delta)}\), the two
upper bounds are respectively
\[
 M^\eta n^{5-2a-b-c+O(\delta)},\qquad
 M^\eta n^{6-4a-2b-2c+O(\delta)}.
\]
Both are negligible against \(n^{6-3s-O(\delta)}\)
under the stated inequalities, with \(\delta,\eta\) small.
Thus one may assume \(P(Y)-W\) is irreducible over \(\mathbb Q\).
For \(P(X)=X^3\) this simply means that \(W\) is not an integer cube.

## 2. Choose the same-block cross-gap, not the hidden p-stride

After the five anchors and **all three primes**, allow one
specified integer value \(D\) for
\(\mathscr R(B)-\mathscr R(B')\). Write \(u=y_1,\ v=x_2\),
\(K=v-u\ne0\), and \(h=x-z\ne0\), as all eight roots are distinct.
For the two actual resultants,
\[
 \mathscr R(B)=K h(x-u)(v-z),\qquad
 \mathscr R(B')=K'(y-x_1)(y-x_3),\quad K'=(y_2-x_1)(y_2-x_3)\ne0.
\]
Hence \(h\) divides both \(P(y)-W\) and
\(D+K'(y-x_1)(y-x_3)\). Their resultant over \(y\) is a nonzero
integer of polynomial height: the first is an irreducible cubic
over \(\mathbb Q\) and the second a nonzero quadratic. The
integral polynomial Bézout identity for the resultant shows
that \(h\) has \(O_\eta(M^\eta)\) possible signed divisor values.
Nothing here assumes \(h\) is one of the actual \(p\)-paired gaps.

Fix a candidate \(h\). Then \(x=z+h\). Expand
\[
 L(z):=P(z+h)-P(z)
    =3\alpha h z^2+(3\alpha h^2+2\beta h)z+
       \alpha h^3+\beta h^2+\gamma h .
\]
The cubic score demands \(L(z)=P(y)-W\), and the fixed resultant
difference demands
\[
 K h(z+h-u)(v-z) = D+K'(y-x_1)(y-x_3).
\]
Add \(K L(z)\) to \(3\alpha\) times the last equation. The
quadratic coefficient in \(z\) cancels, while the linear
coefficient is \(K h(3\alpha(v+u)+2\beta)\ne0\) on the tail.
The right-hand side is cubic in \(y\) with nonzero leading
coefficient \(K\alpha\). Thus \(z\) is forced to be a genuine cubic
polynomial of \(y\) with rational coefficients. Substituting in
\(L(z)=P(y)-W\) yields a genuine polynomial of degree six, because
\(3\alpha h\ne0\). There are \(O(1)\) ordered completions for
each \(h\), regardless of actual root membership restrictions.

## 3. The size of the useful adaptive cut

After excluding the independently negligible reducible branch,
a list of \(J\) integer differences \(D\), chosen arbitrarily
from the five exposed roots and \((p,q,r)\), costs
\[
 O_{P,\eta}\!\left(M^\eta J p^3q^3r^4 D_R^5\right)
   = O_{P,\eta}\!\left(M^\eta J n^{5-2a-2b-c+O(\delta)}\right).
\]
This beats the inverse for \(J\le n^{1-a-b-2c-\rho}\) with a
fixed positive \(\rho\) larger than the small losses. In
particular one can discard a narrow interval of actual
resultant differences, since they always lie in
\(p(qr)^2\mathbb Z\). Unlike the earlier
[aggregate resultant cut](crt-resultant-offdiagonal-and-hidden-row.md#1-a-genuine-pair-of-fixed-level-four-root-resultants),
this shortlist may depend on the dominant prime and
**only five actual anchors**, neither full resultant being
known. It is still an exclusion estimate, not a short list
that is automatically satisfied by the uncontrolled collisions.

The standalone [exact arithmetic check](../experiments/crt_five_anchor_resultant_checks.py) tests divisibility of the Sylvester resultant and the quadratic elimination on 100 bounded-height cubic examples. Here the anchor scalar is assigned by the signed equation, so this is a test of the algebra, not an experiment claiming many true CRT configurations.
