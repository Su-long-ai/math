# Partial class-nine and class-ten footprints below the twelfth threshold

This completes the class-nine and class-ten exclusions for supplied cuts under the
\(\delta>1/15\) degree cap. It is **not** an improvement of the established
\(\delta>1/12\) theorem, because lower classes can also contain twelfth heads,
and it is not a scalar eighth-moment bound. The signs, weights,
critical height, irreducible rational divisors, and genuine Stein pencils here
are those of the [four-head transfer](../checkpoints/original-high-ninth-surface-strata.md).
Set \(L=n^{o(1)}\). Use the signed depressed raw coordinate in which
\(g(x)=x^3+\kappa x\); write \(E_i=\{X_i=t=0\}\) on the Fermat section,
\(\Pi=\prod X_i\), \(S=\sum X_i\), and \(S_i=\Pi/X_i\).
The payoff for a rational finite branch of a quadratic Stein base applies
unchanged to a twelfth fibre: see [this calculation](../checkpoints/original-d6-one-double-ninth.md#1-a-rational-branch-is-enough).
In its proof the true anchor lower bound now grows to
\(R/(L M^{1/12})\ge n^{5/6+\delta-o(1)}\).
A genus-zero quadratic base is paid in the same way as before.

## 1. Exact scope of the changed threshold

The two-crossing inequality is \(T^2\le Lr n^{10}\).
If a selected connected degree is at least fifteen, \(r\le L M^{1/15}\);
hence every such head is discarded for \(\delta>1/15\). The same
signature determinant bound \(L M^{1/b+1/d_i}\) for the genuine
integer heads gives
\[
 (d_i,b_i)=(3,\le4),(6,\le2),(9,\le2),(12,\le2).
\]
In particular the largest excluded exponent in \(n\) is
\(2/5+2/3=16/15\) from a fivefold plane. Good connected twelfth
components are quartic sections by the same Picard and specialization
argument. For the total class \(d\), \(d-v_i\) now runs through
\(1,2,3,4,6,8\). The inequality \(\sum v_i\le d\) gives \(d\le10\).

The cases at \(d=10\) are \((2,2,2,2)\) and \((2,2,2,4)\).
The cases at \(d=9\) are \((1,1,1,1),(1,1,1,3),(1,1,1,5),
(1,1,1,6),(1,1,3,3)\), up to permutation. Lower classes may also
contain newly allowed twelfth heads. In particular, merely resolving
both high classes would not transfer the full avoidance theorem.

At a class-nine order-one doubled twelfth with nonzero first normal
\(x_i A_i+C_i\), odd zeros in \(\operatorname{div}(A_i)\) force the
normal equation to be nonconstant in \(x_i\). Otherwise the two conjugate
quartic boundaries are stationary and their product is a scalar
times a square. The graph is smooth generically in the pencil blowup
since the \(x_i\) derivative is \(A_i\). The rational map from the
fixed Fermat elliptic curve \(E_i\) to \(B_i\) then gives the same
rank-zero / genus-zero payment as the seventh-stratum argument.
For orders \((1,1,3,3)\) and \((1,1,1,5)\) the leading section is
\(\prod X_j^{v_j}\) times a linear section. Take an order-one head on
which that linear section is nonzero. The three other odd coordinate
exponents give nine odd zeros, at most three repaired by the linear
section. For \((1,1,1,6)\) no residual linear section remains and
the other two order-one coordinates supply six odd zeros. Thus
these three order patterns are paid.

For \((1,1,1,1)\), put \(P_9=\Pi J_5\). At any order-one head
which is not yet paid and where \(J_5|_{E_i}\ne0\), evenness implies
\[
 J_5|_{E_i}=c_i S_i\ell_i^2.
\]
Indeed the nine coordinate flexes are distinct, the residual
divisor after subtracting their simple zeros is twice an effective
degree-three rational divisor, and its class differs from a line
by rational two-torsion. The rational Fermat elliptic curve has no
such two-torsion (isomorphic to \(u^3+v^3=1\), with rational
torsion of order three). Hence \(\ell_i\) is a rational line.
The true quartic boundary is \(S_i\ell_i\). If \(\ell_i\) misses
one of the three coordinate triples, the corresponding raw
function has pole degree \(12-3=9\), impossible over a quadratic
Stein base. A rational line through a nonrational point of such
a triple must also hit its conjugate, hence is the coordinate line,
missing both other triples. Therefore \(\ell_i\) is proportional
to \(S-X_i\), the line through the three rational flexes.
Put \(c_i=0\) on zero restrictions. Subtract the matching restrictions
to obtain \(J_5=S^2\sum_i c_i S_i+\Pi L_1\).

There is one further top condition if at least two \(c_i\) are
nonzero. At the rational flex with \(X_i=X_j=0\), any clean
quartic boundary \(S_i(S-X_i)\) has order two, with the other two
points of the \(X_j\)-triple simple. Were the true quartic smooth
at the rational flex, \(t\) would have order two and \(X_j\) order
one there; this would contribute an odd pole to \(x_j\), in addition
to the even degree ten from points where \(X_j\ne0\). Thus each
of the two conjugate (generic, geometrically connected) quartics
is singular there. On \(X_i=t x_i\) their product, times the one
fixed factor \(t\), has local order at least five in \(X_j,t\).
Since \(x_i\) varies, the original local section has the same lower
bound in \(X_i,X_j,t\): distinct powers of \(x_i\) cannot identically
cancel. The term \(\Pi^2 L_1\), restricted to \(t=0\), now forces
\(L_1=0\) at that flex. Two clean heads furnish at least five of
the flexes, spanning \(S=0\), hence \(L_1=cS\).
The all-zero case and \((1,1,1,3)\) are handled in §1a,
one through three nonzero coefficients in §1b, and four
nonzero coefficients in §1b's concluding two-head comparison.

For the mixed class-ten order \((2,2,2,4)\) the top section is
\(\Pi^2 X_4^2\) after scaling. At an order-two head, a stationary
quartic boundary would be \(S_iX_4\). Choose \(j\notin\{i,4\}\).
Its three \(X_j\)-points are simple and \(x_j\) is finite there;
its pole degree at all other points is \(12-3\), even if those
points separate on normalization. This is odd, contradicting even
degree over \(B_j\). Thus all three such heads are moving. The moving case is paid in §1c.

## 1a. Class nine: the mixed orders and the stationary all-zero top

For \((1,1,1,3)\) write \(P_9=\Pi X_4^2 L_3\). Each order-one
head \(i\le3\) whose first coefficient is nonzero is either
Fermat-paid or has \(L_3|_{E_i}=c_i S_i\): there are nine prescribed
odd flexes, and the residual cubic just meets those nine. Its
true fixed quartic boundary is \(S_iX_4\). For any other \(j\le3\),
the \(X_j\)-triple is simple, hence the raw pole degree is \(12-3=9\),
contrary to that quadratic base. Thus all those restrictions are
zero and \(P_9\) is proportional to \(\Pi^2 X_4\).

In class nine with all four order-one heads and \(c_i=0\) in §1,
write \(P_9=\Pi^2 L\). We first analyze heads \(i\) of order one
where \(L\) is not proportional to \(X_i\); in the mixed case
this means \(i\le3\). The true quartic boundary \(D_i\) is fixed,
and the norm scalar is constant since its normal \(x_i\)
coefficient vanishes. Thus \(P\), up to this constant, is the
product \(q_i q_i^\sigma\) of the two true quartics. If its
positive-genus quadratic base ramifies at infinity, in its
squarefree odd model the two growth orders must both be \(9/2\).
The invariant polynomial part has degree at most four, so the
top of \(P\) would be the anti square times \(X_i^{\deg\Delta_i}\)
with \(\deg\Delta_i\ge3\), contrary to \(X_i\)-order two. If
unramified, the growth orders are four and five (each at least four,
sum nine, from the integral pure-cube gauge). The order-five
factor is the top anti part and thus contains
\(X_i^{\deg\Delta_i/2}\). Consequently the \(X_i\)-order is two
on that factor and zero on the degree-four factor. The latter,
restricted to \(E_i\), is precisely \(D_i\).
Both statements follow by substituting \(Y=x_i\widetilde Y\)
at the two infinity places, as in §2 below.

We use a local parity observation. If \(D_i\) at the \(X_j\)-triple
has exponent one at all its points without overlapping any further
boundary factors, the raw pole degree \(12-3=9\) is odd. If the
exponent is two at all three, the six boundary orders there
leave degree six outside the triple. At a smooth point of boundary
order two the raw function has a simple pole (\(t\) has order
two and \(X_j\) order one). At a singular point it has none:
boundary intersection multiplicity two forces no tangent along
\(t=0\), hence the valuation of \(X_j\) is at least that of \(t\)
on every normalized branch. The nonreal flex pair contributes
evenly since it is conjugate over the regular function field
of \(B_i\). Thus the rational flex must be singular, by parity of
the raw degree over \(B_j\). This applies independently to the two
true quartics. Substituting \(X_i=x_i t\) now shows the original
local section at that flex has order at least five, since
it is \(t\) times the product of two singular equations. Here
the fixed power of \(t\) really is one, as the norm scalar is constant
and the two true affine factors have degree four. Generic \(x_i\)
coefficients of the Taylor polynomial preserve the claimed order.

For \(L=X_4\), at any such \(i\le3\) the small degree-four
factor is a coordinate monomial. Its exponents at the two other
order-one coordinates are at most two, and the \(X_4\) exponent
at most three. Thus at least one other order-one exponent is one
or two. Exponent one is impossible by oddness; exponent two
forces local order at least five at the corresponding rational
flex, whereas \(\Pi^2X_4\) there has local order exactly four.
This pays both the mixed order case and coordinate \(L\) in
the four order-one case.

For noncoordinate \(L\) all four heads above apply. If
\(L(P_{ij})\ne0\) at a rational flex, it misses the entire
\(X_j\)-triple on \(E_i\): a rational line through one nonreal
point also contains its conjugate, hence would coincide with
\(X_j=0\) on that plane. The small factor cannot contain \(E_j\)
by the same sequence (exponent one odd, exponent two forces
local order five contrary to leading order four).
The part of its boundary coming from \(L\) has degree at most
three. Since \(D_i\) has degree twelve, at least two of the
other \(E_j\)'s must occur. Thus at least two of the complementary
pairs of coefficients of \(L\) agree in each three-subset of the
four coefficients. This forces all four coefficients equal;
so \(L=S\) up to scale.

There are three distinct \(S\)-lines, each meeting \(E_i\) at
one rational flex, with no other overlaps of the three \(X_j\)
triples. At a triple let \(a=0,1,2\) be the \(E_j\)-multiplicity
of the small factor, and \(\ell=0,1\) whether it has the line
through that rational flex. The possibilities \((0,1)\) and
\((1,0)\) are odd raw degree. In \((2,1)\) the nonreal points
contribute an even amount as above, and the remaining pole budget
outside this triple is five. At a smooth rational flex of order
three the pole order would be two, again impossible. Both true
quartics are therefore singular with boundary order three, so
their quadratic local forms are divisible by \(t\). The local
degree-five term of \(P\) under \(X_i=x_i t\) would then be
divisible by \(t^3\). But the top \(\Pi^2 S\) in local coordinates
\(u=X_i,v=X_j\) has order-five term a nonzero constant times
\(u^2v^2(u+v)\); its \(u^2v^3\) gives a nonzero coefficient
of \(x_i^2t^2v^3\) after substitution, not cancellable by
terms involving \(t\). This excludes \((2,1)\).
The remaining \((0,0),(1,1),(2,0)\) with total boundary degree
twelve force either all three \((1,1)\), or two \((2,0)\).

In the first type the small and large leading factors are
\(S_i S\) and \(X_i^2 S_i\). Both vanish on every \(E_j\ne E_i\);
so the first subleading norm identity gives \(P_8|_{E_j}=0\).
There is no term linear in \(t\) in the original ambient Fermat
deformation, so this is the physical first normal coefficient,
contrary to the nonzero stationary boundary at \(j\). Hence
all heads have the second type. If \(i\)'s small factor misses
the \(j\)-triple, \(P_8|_{E_i}\) is nonzero at every flex of the
triple, hence \(j\)'s small factor misses \(i\)'s too. The four
omissions pair as \((i,\ell),(j,k)\). On \(E_j\) the small factor
\(X_j^2 X_k^2\) vanishes and the large factor \(X_i^2 X_\ell^2 S\)
survives. The subleading identity would require that this large
factor times a cubic section equals a nonzero constant times
\(D_j^2=X_i^4 X_\ell^4\) on \(E_j\). At the rational flex on
\(E_j\) where \(X_k=0\), \(S=0\) but \(X_i X_\ell\ne0\).
This is a contradiction and pays the all-zero class-nine case.


## 1b. Nonzero stationary coefficients: only four active remain

For all four order-one heads call \(i\) active if \(c_i\ne0\).
If there are at least two, the top is \(P_9=\Pi S(S R_3+\lambda\Pi)\)
by §1, with \(R_3=\sum c_i S_i\). A different active quartic
gives a simple pole at a nonreal flex for every raw head other than
itself, so every \(B_i\) is unramified over infinity.
At an active head the stationary norm scalar has degree one.
The normalized quartics both grow to degree four after the usual
\(Y=x_i\widetilde Y\) substitution; the scaled norm factors
have degree five. Their \(X_i\)-orders sum to two and their difference
is divisible by \(X_i^{\deg\Delta_i/2}\) with \(\deg\Delta_i/2\ge2\).
Each has order one. After removing \(X_i\), both degree-four
leading factors restrict to \(D_i=S_i S\) on \(E_i\).
If \(j\) is inactive, \(X_j\mid R_3\). At either nonreal flex
of \(E_i\cap E_j\), \(R_3/X_j\) is nonzero (its coefficient is
\(c_i X_k X_\ell\)) and \(S\ne0\). Thus \(P_9/X_i\) has
exactly the double divisor \(E_j\) locally there. The two factors
each have a simple zero on \(E_i\) at this point, so each contains
\(E_j\) once globally. The first subleading norm term on \(E_j\)
would give \(X_i P_8|_{E_j}=0\), as the top vanishes there and
the original ambient deformation has no linear term. This
contradicts the nonzero stationary normal at \(j\). Thus exactly
two or three active heads are excluded.

Suppose exactly one active at \(i\), coefficient \(c\).
The order-five singularity test in §1 at its three rational
flexes says \(L_1|E_i\) is proportional to \(S|E_i\), since the
three flexes span that line. Hence
\[
 P_9 = X_i S_i^2\, Q,\qquad
 Q=cS^2+\lambda X_i S+\eta X_i^2 .
\]
Use the genuine smaller norm factor (degree four) at any nonactive
head \(j\ne i\), exactly as in §1a. For \(\eta\ne0\) the two
planes in the factorization of \(Q\) miss the rational flex for
both other nonactive heads \(k,\ell\). Taking either coordinate
divisor \(E_k,E_\ell\) in that smaller factor is impossible:
its rational boundary multiplicity would be one or two; one
is a simple rational intersection and impossible by parity, and
two gives the order-five forced singularity contrary to the
top local order four. The nonreal contributions are even by
conjugation, whether or not the planes visit them.
Then the total boundary from \(E_i\) and the two planes is at
most nine, insufficient. Thus \(\eta=0\).

First let \(\lambda\ne0\). The section \(L_2=cS+\lambda X_i\)
is geometrically integral on the Fermat surface. For a reducible
plane section there must be a Fermat line; writing the line as
two coordinate pairings with cube-root ratios shows that
\(1+\lambda/c\) would be a cube root of unity. It is rational
and different from one, impossible. At the rational flex of
\(j\) with either of the other nonactive heads \(k,\ell\), it
does not vanish. Local top there is a unit times
\(u^2v^2(u+v)\), so the constraints of §1a apply unchanged:
coordinate multiplicity and \(S\)-line multiplicity can only be
\((0,0),(1,1),(2,0)\).
The smaller factor uses zero or all three of the \(S\)-lines,
since the other parts of the leading divisor are hyperplane
sections. With all three lines it and the larger factor both
contain \(E_k,E_\ell\), contrary to the nonzero \(P_8\) there.
With no line, if \(L_2\) is absent the only option is \(X_k^2X_\ell^2\).
That option is impossible by comparing \(P_8\) at \(P_{ji}\):
it is nonzero from the smaller factor at \(j\) and zero from
\(P_8|E_i\) proportional to \(D_i^2\). If \(L_2\) is present,
the smaller factor must be \(X_i X_k^2 L_2\) or \(X_i X_\ell^2 L_2\),
simply by degree and the even exponents at \(k,\ell\).
Each of the three nonactive heads then misses exactly one
other nonactive partner; the omission is reciprocal by comparing
\(P_8\) at their rational flex, where \(L_2\ne0\). This is
impossible on three vertices.

Finally \(\lambda=0\), the case \(P_9=c X_i S_i^2 S^2\).
At \(j\ne i\) a nonactive other coordinate exponent of one
in the small factor is impossible: both leading factors
would vanish on that head and pay by \(P_8\). Let \(a_i\le1\)
and \(a_k,a_\ell\in\{0,2\}\) be the coordinate multiplicities,
and let \(b_i,b_k,b_\ell\in\{0,1,2\}\) count the three
\(S\)-lines (indexed by the rational flex on \(E_j\)) with
multiplicity. Their sum is \(0,3\) or \(6\) by degree.
If zero, the only possible factor is again the one missing
the active head. If six, degree forces one of \(a_k,a_\ell=2\).
There its boundary order is four, so the rational flex
must again be singular in both true quartics: if smooth,
its raw pole order is three, the other two flexes contribute
evenly, and outside the triple the pole degree is four.
At a singular fibre point with boundary order four its
quadratic and cubic homogeneous local parts are divisible
by \(t\). Therefore the degree-six part of the product times
the fixed \(t\) is divisible by \(t^3\) after \(X_j=x_jt\).
The original local top \(u^2v^2(u+v)^2\) contains \(u^2v^4\)
and contradicts this as before.
If the line multiplicities sum to three, degree forces
\(a_i=1\), one other \(a_k=2\), and \(a_\ell=0\) after relabeling.
Here \(b_i=1\): zero is odd and two gives boundary order three,
hence a singular rational flex as before. Its degree-five
term would be divisible by \(t^3\) though the local top
\(u^2v(u+v)^2\) contains \(u^2v^3\).
Also \(b_k\le1\) by the order-four test, and \(b_\ell=0\) or two
by parity. Thus \(b_k=0,b_\ell=2\). Dividing the degree-four
small factor by \(X_iX_k^2\) leaves an actual linear section
with a doubled \(S\)-line, impossible. This pays the single
active case. It remains to treat four active heads.




**Four active heads: a true nonreal flex rules out any divisor
allocation.** As before all bases are unramified at infinity,
and each pair of degree-five leading norm factors, divided
by its own coordinate \(X_i\), gives two quartics
\(U_i^\pm\). Their restrictions to \(E_i\) both equal the
fixed \(D_i=S_i S|_{E_i}\) after normalization. Put
\(F=S R_3+\lambda\Pi\). At a nonreal flex \(P_{ik}\)
of \(E_i\cap E_k\), the residual \(F\) is smooth with
linear part a nonzero multiple of
\(c_k X_i+c_i X_k\). This follows by expanding \(R_3\)
at \(X_i=X_k=0\); \(S\ne0\) at the nonreal flex. In the
product \(P_9/X_i=S_i S F\), the only two local factors
there are \(X_k\) and that branch of \(F\), with
multiplicity one each. The restrictions of both quartics
to \(E_i\) give simple zeros. Therefore one quartic
contains \(X_k=0\), the other the branch of \(F\).
The first derivative in the normal direction \(X_i\) at
the fixed flex is zero for the former and nonzero for
the latter. The ambient homogeneous Fermat chart does
not affect these derivatives, since the dependent
coordinate has zero first variation in \(X_i,X_k\)
at this flex.

Let \(C/B_i\) be the generic normalized true \(i\)-quartic.
Choose the nonreal flex in its boundary with \(X_k=0\);
it is a unique smooth point with simple boundary.
Use \(t\) as uniformizer and name the other slots \(j,\ell\)
so that \(x_j=1/t\) and \(x_\ell/x_j\to r\), where
\(r^3=-1,\ r\ne-1\). The limiting finite value \(z\) of the
raw \(x_k\) is a function on \(B_i\), after adjoining the
constant \(r\). Indeed the linear jet of the actual quartic
at that point gives \(z\) as minus the appropriate cubic
coefficient evaluation divided by the nonzero boundary
derivative \(r(1+r)\). At the two infinities of \(B_i\),
its slopes as a function of \(x_i\) are different:
they are exactly those two normal \(X_i\)-derivatives
of \(U_i^\pm\), divided by that same constant.
Thus \(z\notin\overline{\mathbb Q}(x_i)\). This simply uses
that a rational function of \(x_i\) has the same Laurent
germ at both unramified infinities when expressed in \(1/x_i\).
The reciprocal statement from the generic \(k\)-quartic
says \(x_i\) has a nonrational limiting value over the
field \(\overline{\mathbb Q}(x_k)\) at the same nonreal flex.

Now fix the third head \(j\), and view the same actual branch
from the generic \(i\)-quartic. Its image at infinity of \(B_j\)
determines one leading quartic \(U_j^\sigma\). The local
initial product of its two possible leading quartics on
the Fermat surface at \(P_{ik}\), where \(i,k\ne j\), is
\[
             \text{const}\cdot X_i X_k(c_k X_i+c_i X_k).
\]
All three lines are distinct. Every leading factor on a chosen
sheet gets a subset of these actual local divisors. If
the chosen factor vanishes to order zero, the order-four
term of the true \(q_j\) at the branch cannot vanish.
If it vanishes to order one, evaluate \(q_j/x_j^3\) to get
a nonzero linear form in \(x_i,z\) plus a fixed constant.
This is impossible: it either makes \(x_i\) constant or
makes \(z\) rational in \(x_i\).

If it vanishes to order two, the leading degree-two equation
is the product of its assigned two linear forms, evaluated
on \((x_i,z)\), plus affine terms. To justify the correction
exactly, \(x_\ell=r x_j+O(1/x_j)\) in the original depressed
gauge (the actual cubic score, with the other two variables
finite, has no quadratic term). The degree-three part has
constant at order \(x_j^3\), which must first vanish, and
at order \(x_j^2\) contributes only linear forms in the two
finite coordinates. Smaller degrees contribute just a constant
there. Therefore if the assigned product contains \(X_i\),
its equation is linear in \(z\), and with a nonzero coefficient
as a rational function of \(x_i\); it again makes \(z\)
rational in \(x_i\). Thus the chosen sheet in an order
\(1+2\) distribution would have to carry \(X_k\) and the
branch of \(F\), with \(X_i\) alone on the other sheet.
But applying the calculation to the generic \(k\)-quartic
instead forces the **same** order-two factor to carry
\(X_i\) and the branch of \(F\), contradiction.

Only \(0+3\) is possible at any nonreal pair of heads other
than \(j\). Consequently for this fixed \(j\), all its three
other coordinate divisors belong to the same leading quartic.
After removing \(S_j\), that quartic is a linear section.
It must still contain the local \(F\)-branch at both nonreal
flexes of each pair of those three coordinates. A linear
section through the two distinct flexes on \(X_i=X_k=0\)
lies in the span of \(X_i,X_k\). The intersection of those
three pairwise spans is zero, contradiction. This argument
allows arbitrary reducibility of \(F\) away from the specified
smooth nonreal points and does not pass a generic binary
fibre factorization to integer solutions.

All class-nine order patterns are therefore paid.

## 1c. Class ten: the mixed order is completely paid

For \((2,2,2,4)\) let the exceptional head be 4. The leading
section is \(A^2\) with \(A=\Pi X_4\). At an order-two head \(i\)
a constant boundary is necessarily \(S_iX_4\), and for any other
order-two head \(j\) the \(X_j\)-triple there is simple, giving odd
degree \(12-3\) over the quadratic \(B_j\). Thus all three
order-two heads move.

The boundary map of an order-two head on \(E_i\) has line-bundle
degree at most two: multiplication with its conjugate pulls back
\(O(1,1)\) and its norm is the order-two normal pencil. After
the genus-zero payment, any such moving map is a pencil.
For genus one this is Riemann--Roch for degree at most two;
in higher genus the only possibility is the hyperelliptic
pencil (which here is the raw map). The moving part of a pencil
on the smooth Fermat curve has simple generic zeros outside any
given finite set: it is the generic fibre of the separable map
after removing the base divisor. Hence a moving order-two head
forces all *other* raw quadratic bases unramified over infinity,
by the simple poles there. Because three heads move, all are
unramified.

Consider a non-invariant genus-one mover. Use the actual two
degree-two maps and the bidegree \((2,2)\) equation from
[the eighth-stratum proof](../checkpoints/original-d8-noninvariant-elliptic-boundary-divisors.md).
Its two true leading scaled factors have degree five now.
They each contain \(X_i\) and divide \(A^2\), so their
boundary monomials after that factor have coordinate exponent
sums \((2,2,4)\), and total degree four each.
If these monomials coincide the two involutions coincide,
contrary to non-invariance, exactly as in that proof.
At a coordinate where one exponent is smaller, its squared
boundary order is at most zero (if the sum is two) or at
most two (if the sum is four). The middle coefficient in the
order-two normal pencil, however, has exponent at least one
or three respectively: \(P_9\) is divisible by
\(\Pi X_4^2\) since all order-two heads have order at least two
and the fourth has order four, and there is no linear ambient
deformation at \(t=0\). The middle coefficient is
\((P_9/X_i)|E_i\). Evaluating the binary pencil expansion via
these vanishing orders forces the coefficient of the square of
the smaller boundary term to be zero. Both directions occur
because the monomials differ but have equal total degree.
Thus both unwanted \(x s^2\) and \(x\) terms in the bidegree
equation vanish, giving the same discriminant
\((a x^2+b x+c)^2-d\), \(d\ne0\), and the same divisor payment.

It remains that all three movers are invariant. Their normalized
leading boundary pencil is linear in \(x_i\) with leading form
\(S_iX_4\), and the norm scalar is constant. Therefore in the
notation of (2) \(P=G_i^2-J_i^2\), with \(J_i=\sqrt{\Delta_i}L_i\)
of growth at most five initially. The two leading norm factors
are monomials, each with \(X_i\)-order one and both restricting
to \(S_iX_4\) after removing \(X_i\); hence both are \(A\),
and the growth of \(J_i\) is at most four. For any pair
of moving heads \(i,h\) compare
\[
       (G_i+G_h)(G_i-G_h)=J_i^2-J_h^2 .
\]
At a common maximal growth above or equal to two, any nonzero leading
square root is \(X_i^{m_i}U_i\), where \(m_i=\deg\Delta_i/2\ge2\).
If the maximal growth is four, \(\deg U_i\le2\).
On both \(E_j,E_4\) for the third moving head \(j\), the two
leading squares agree, since \(G_i+G_h\) leads with \(2A\).
Consequently \(U_i|_{E_e}\) (\(e=j,4\)) is a multiple of \(X_h^2\),
or zero: it has at least a double zero at the three points
\(X_h=0\) on that Fermat elliptic curve (if head \(h\) is strict
the whole restriction is zero). The two multiples agree at
\(E_j\cap E_4\) because \(X_h\) is nonzero. It follows that
\(U_i\) belongs to the span of \(X_h^2\) and \(X_jX_4\).
Comparing with the other mover instead forces it into the
span of \(X_j^2\) and \(X_hX_4\), whose intersection is zero.
At maximal growth three or two the same double-zero requirement
already forces zero on each of the two curves, impossible for
\(\deg U_i\le1\). Since the nonzero \(J_i\) have growth at
least two, this excludes the mixed class-ten order.



## 1d. Class ten, all order two: every moving case

The preceding mixed proof has an all-order-two analogue. A moving
head with positive genus is a pencil for the same bound of at most
two on the boundary line-bundle degree. Simple moving boundary
zeros exclude ramification at every other head. We first pay an
unramified *non-invariant* elliptic mover, so that the only potential
ramified non-invariant mover is the sole moving head.

**Unramified non-invariance.** Write again \(P_{10}=\Pi^2 Q_2\).
Normalize the two leading factors at an unramified non-invariant
head \(i\) to growth five, as in §1c. Each has \(X_i\)-order
exactly one because its boundary value is a nonzero quartic.
After removing that coordinate their product is \(S_i^2 Q_2\).
In particular \(Q_2|E_i\ne0\), as is also immediate from a
degree-two moving normal pencil. The bidegree \((2,2)\) equation
in the two boundary parameters and its discriminant payment are
as in §1c. Its two boundary vectors are the Fermat restrictions
of the two degree-four factors, defining the pencil. In the
middle coefficient it suffices that each squared boundary term
is the unique term of lowest order at some point where the
physical middle coefficient vanishes to greater order.
Here the middle coefficient is \((P_9/X_i)|E_i\), divisible
by each coordinate of \(S_i\).

An additional simple-root test is helpful. If the generic
boundary at the rational flex of \(X_j=0\) has a simple zero,
then \(x_j\) is finite at that point. Its degree is odd:
the nonreal conjugate pair contributes an even amount
both to the total boundary degree and to the raw pole degree,
and the rational simple point accounts for one boundary degree
and no pole. The other poles contribute exactly their boundary
orders. This contradicts the quadratic \(B_j\). In particular
if both boundary vectors contain \(X_j\) and one stripped
vector is nonzero at the rational flex, the pencil has
such a simple zero there.

Strip the coordinate factors other than \(X_i\) from the two
degree-four sections before dividing the residual \(Q_2\).
Their residual classes are integral multiples of the hyperplane
class, and sections in classes zero, one and two are represented
by polynomials; their equality in degree two is literal, not
merely modulo Fermat. Thus residual either is all given to one
factor or splits into two linear sections. This remains valid
even if a quadratic section of the Fermat surface itself is
geometrically reducible but its polynomial does not factor.

* With no coordinate factor in \(Q_2\), if it all goes to one
  factor, that factor has coordinate exponents \((0,1,1)\)
  or \((0,0,2)\) up to order. The first has a balanced simple
  coordinate at a rational flex of the complementary pure monomial.
  In the second the complementary monomial's square is killed
  at its zero-exponent group. The other square is killed unless
  \(Q_2\) vanishes at both whole triples where its factor has
  coordinate exponent zero. In that event \(Q_2|E_i\) is
  proportional to the product of those two coordinates
  (a ternary quadratic vanishing at a whole triple vanishes
  on its coordinate line). The true generic boundary then
  has a simple rational flex at one of those groups.
* If each factor gets one non-coordinate linear section, the
  coordinate exponents are either balanced \((1,1,1)\), or the
  complementary permutations \((0,1,2)\) and \((2,1,0)\).
  In the balanced case both residual linear forms must vanish
  at all three rational flexes by the simple-root test. They
  would therefore be proportional on \(E_i\), contradicting
  non-invariance. In the asymmetric case the two squares are
  killed at the respective zero-exponent groups, unless one
  residual linear section vanishes at the whole group.
  It would then be that coordinate on \(E_i\), and be nonzero
  at the rational flex of the balanced group, again impossible.
* For \(Q_2=X_e L\) with \(L\) non-coordinate, \(e\ne i\).
  Neither of the two ordinary groups is balanced at one,
  because the factor without \(L\) would give a simple
  rational flex. The factor with \(L\) therefore has exponent
  \(3\) at \(e\) and zero at both ordinary groups, or exponent
  \(1\) at \(e\), with \(0,2\) at the ordinary groups.
  In the first case both squares are killed (one linear
  section cannot vanish at both whole ordinary triples).
  In the second case both are killed unless \(L|E_i\) is
  proportional to the low ordinary coordinate. Then the
  rational flex of group \(e\) is simple in the generic pencil.
* For \(Q_2=X_e^2\) no ordinary balanced group at one is possible,
  and each of the two monomials has a zero exponent somewhere
  the other is nonzero. For \(Q_2=X_eX_f\) with distinct \(e,f\)
  neither equals \(i\), and the one ordinary group cannot
  be balanced. The exponents at \(e,f\) on the smaller
  ordinary side are \((1,3),(2,2),(3,1)\). The first and
  last kill both squares using opposite zero exponents, and
  the middle has a generic simple rational flex at one of
  \(e,f\). Thus these cases are also paid.

In all cases of killing both coefficients the same
\((a x^2+b x+c)^2-d\) discriminant applies; the conclusion
has not been inferred just from geometric branch symmetry.

**Invariant movers.** After the preceding payment, if all
boundary maps are invariant their nonzero ternary restrictions
of \(Q_2\) are squares (at an invariant moving head the true
linear pencil has square norm, and at a stationary one
the norm scalar multiplies a square). Thus \(Q_2=\ell^2\).
When \(\ell\) is a coordinate, every other head must move
because \(S_i\ell\) would give a stationary simple triple.
Their three top norms equal \(A=\Pi\ell\). The three-mover
comparison of §1c works unchanged using the two complementary
coordinate curves and rules this out. For non-coordinate
\(\ell\), three invariant movers likewise suffice; leading
factors must equal \(A\), since at each coordinate triple
the common boundary \(S_i\ell\) has a simple zero somewhere
and the summed coordinate multiplicity is two. If at most
two move, there are at least two stationary heads and
their boundary parity gives \(\ell=S\) by restricting to
both coordinate planes. One moving head suffices for the
following square descent.

Write \(A=\Pi S\), \(P_9=2A R_4\) as before. Moving norm
scalars are constant; after translating stationary coordinates
their scalars are \(x_j^2+t_j\).
For moving head \(i\) with boundary pencil \(x_i D_i+B_i\)
the true first normal coefficient gives \(R_4|E_i=B_i\);
for stationary \(j\), \(R_4|E_j=0\).
Set \(P_0=A+R_4\). Then the leading residual \(R_8\)
of \(P-P_0^2\) restricts to zero on moving \(E_i\)'s and
\(t_jD_j^2\) on stationary \(E_j\)'s. These are physical normal
coefficients, valid after translation as well; the \(A\)
factor already vanishes on each coordinate plane, so the
leading order-two normal pencil is unaffected by lower
terms of the translated ambient equation.

For an unramified moving head, write \(P=G_i^2-J_i^2\).
It gives \(R_8|E_j=-X_i^{2m_i}U_i^2\) at any stationary
\(j\ne i\), with \(m_i\ge2,\deg U_i\le2\).
The order at either nonreal flex of \(E_i\cap E_j\) is at
least four but \(D_j^2\) has order two. Hence every
stationary \(t_j=0\). Then \(R_8\) vanishes on every
coordinate curve, forcing \(U_i\) to be divisible by
all three other coordinates, impossible. In particular
\(R_8\) is divisible by \(A\) from the moving comparison.
Any stationary head active at degree eight would then
have its anti coefficient divisible by all three other
coordinate divisors and \(S\), requiring degree at least
four against the strict bound of three. Peel the common
square and repeat. If the leading residual has even degree
\(r\le6\), an active mover would need a half-square
\(X_i^{m_i}U_i\) of degree at most three. Against another
mover, the necessary double zeros on the two complementary
coordinate curves already exclude \(\deg U_i\le1\).
With a sole mover, compare it with two different stationary
heads: simple triple zeros on the complementary curves
force a linear \(U_i\) proportional to the compared coordinate
in both cases, again impossible. A stationary active head
now cannot survive the \(A\)-divisibility furnished by
the strict mover, and all strict means another square peel.

The sole invariant mover might itself ramify at infinity.
Then it is the only mover, the others are unramified
stationary, and its half-anti growth may a priori be \(9/2\).
The leading degree-nine anti square compared against each
stationary norm would have to contain \(A\) after localizing
at that stationary coordinate; varying the head forces
the anti coefficient to contain all three other coordinates
and \(S\), impossible at degree at most three.
Thus the growth is at most \(7/2\). This strict mover makes
\(R_8\) divisible by \(A\) and all \(t_j\) zero as before.
In descent, at odd residual degree only the ramified mover
can be active, and the stationary norms force \(A\)-divisibility
again; at even degree the mover is strict. The same degree
contradiction closes this case.

**Sole ramified non-invariant mover.** All other heads are
stationary (another mover would exclude this ramification).
Three nonzero stationary restrictions yield \(Q_2=\ell^2\)
or a rank-three quadratic supported on their three coordinates:
this follows from rank-one three-by-three restrictions,
using the fourth diagonal if nonzero. In the exceptional
rank-three case all three other diagonals are nonzero and
each stationary restriction is a line missing the moving
coordinate. Its pole parity is impossible. A coordinate
square similarly violates a different stationary head's
pole parity, so \(\ell=S\).
The three stationary unramified norms give \(P_9=2\Pi S R_4\)
and \(R_4|E_j\) proportional to \(D_j\) there, as in §2.
The bidegree \((2,2)\) image of the ramified raw map and
its other boundary pencil can be written with leading
\(a x^2 s^2\), the common infinity value of the boundary
parameter being \(s=0\). That parameter is unramified
there: two elliptic involutions fixing the same point
would agree. Consequently its middle coefficient
\(x(A s^2+B s+C)\) has \(C\ne0\) because locally
\(x\asymp s^{-2}\). Write the boundary pencil
\(M+sN\), with \(M=S_i S|E_i\). Substitution \(s=-M/N\)
gives the middle section \(A M^2-BMN+C N^2\).
It equals \(2M R_4|E_i\) up to a nonzero scalar.
Hence \(N\) vanishes at all nine flexes and is divisible
by \(S_i\) on \(E_i\). At every rational flex the stationary
head has \(R_4=0\), so the middle section has order at least
three, forcing \(N\) to have order at least two there.
The residual line \(N/S_i\) would vanish at all three
rational flexes and be proportional to \(S\), contradicting
the independence of the pencil. This pays the ramified case.

Thus **every class-ten moving configuration is paid**.
The stationary configurations are addressed in §§2–6.


## 2. Stationary simple-top class ten and the exact norm dependence

Assume the all-doubled-twelfth order \((2,2,2,2)\) and that all
four boundary maps to the quartic sections on \(E_i\) are constant.
Write \(P_{10}=\Pi^2 Q_2\). Evenness on each \(E_i\) and the
rational Fermat two-torsion argument above give that each ternary
restriction of \(Q_2\) is zero or a scalar linear square.
Consequently the rational quadratic matrix is of rank one: choose
a nonzero diagonal entry, and compare the three-by-three
principal matrices containing it; if all diagonal entries vanish
all off-diagonal entries vanish as well. The same pole test used
above at a nonzero restriction now forces the linear section to be
proportional to \(S\). It cannot be a coordinate because the other
heads would miss a whole triple. Scale \(P_{10}=(\Pi S)^2\), and
write \(A=\Pi S\), \(D_i=S_i(S-X_i)\). Each fixed true boundary is
\(D_i\). A generic quartic at any different head gives simple
nonreal flex poles in \(x_i\); hence \(B_i\) is unramified at
infinity. Pay genus zero and any finite rational branch first.

We use the finite-place calculation in
[the eighth footprint, §3](../checkpoints/original-seventh-eighth-double-ninth-footprints.md#3-normal-forms-at-an-unramified-higher-genus-eighth-head)
with the following precise substitutions: the normalized true
ternary equation \(q_i\) has degree four in the other variables,
and fixed leading homogeneous form \(D_i\), in the monic
pure-cube gauge. Its product with its conjugate is \(P/\lambda_i\);
\(\lambda_i\) is the monic degree-two scalar of the order-two
normal pencil. At all finite places the monic score quotient is
integral after residue (its leading ternary Fermat cubic is
irreducible). Its coefficient valuation is therefore
multiplicative. The fixed nonzero boundary coefficient gives both
minima nonpositive, and \(\lambda_i q_i\) has no finite pole on
\(B_i\). The squarefree model gives
\[
 \lambda_i q_i=G_i+\sqrt{\Delta_i}L_i,\qquad
 \lambda_i P=G_i^2-\Delta_i L_i^2.                                    \tag{2}
\]
Here \(L_i\ne0\), \(m_i=\deg\Delta_i/2\ge2\). Substituting
\(Y=x_i\widetilde Y\) at each of the two unramified infinities
gives both \(q_i\) growth orders at least four from their fixed
boundary. Their sum is at most eight since \(\lambda_i P\) has
degree twelve and the scalar has degree two. Thus they both
have order four, and \(\deg G_i,\ \deg L_i+m_i\le6\).

On the Fermat surface the two leading degree-six factors of (2)
have \(X_i\)-orders summing to four. Their difference is divisible
by \(X_i^{m_i}\), so both orders are two. After division by \(X_i^2\),
their leading quartics restrict to the fixed \(D_i\).
For \(j\ne i\) the summed order along \(E_j\) is two; neither factor
can have order two there since \(D_i\) has simple nonreal flex
zeros on \(E_i\cap E_j\). Thus both contain all three remaining
coordinate factors once. The two residual linear sections have
product \(S^2\), and both are \(S\) after normalizing boundary.
Indeed \(S=0\) cuts three reduced lines, and no plane section of
the smooth Fermat surface can contain a doubled line: it would be
tangent everywhere along that line, while the Fermat Gauss map
\([X_j]\mapsto[X_j^2]\) is finite. This proves the strict bound
\[
                 \deg L_i+m_i\le5,\qquad
                 (G_i)_6=X_iA.                                      \tag{3}
\]

Write \(\lambda_i=(x_i+s_i)^2+t_i\). The degree-eleven identity in
(2) and (3) first give \(P_9=2A R_4\): each \(E_j\) and each line
of \(S\) divides \(P_9\) by taking a head different from its
coordinate divisor. In the first normal pencil its \(x_i\)
coefficient is \(2D_i R_4|_{E_i}\); hence
\(R_4|_{E_i}=s_i D_i\). The original Fermat deformation has no
linear \(t\) coefficient, so these are genuine coefficients.
After a rational translation in each head leaving \(P_{10}\)
unchanged, take \(\lambda_i=x_i^2+t_i\), \(R_4=a\Pi\), and set
\(P_0=A+a\Pi\). For \(R_8=(P-P_0^2)_8\) one has
\[
 R_8|_{E_j}=t_jD_j^2,\qquad
 R_8 + t_i A^2/X_i^2
     =2(A/X_i)\,\widetilde B_i-a_i X_i^{2m_i-2} U_i^2 ,              \tag{4}
\]
where \(U_i=(L_i)_{5-m_i}\), \(a_i=\operatorname{lc}\Delta_i\), and
\(\widetilde B_i=(G_i-x_iP_0)_4\). For \(j\ne i\) the terms
containing \(A/X_i\) vanish on \(E_j\). At either nonreal flex in
\(E_i\cap E_j\), \(D_j\) has a simple zero, so if \(t_j\ne0\)
the left side has order exactly two there. Unless \(m_i=2\), the
right side has order greater than two. For this order comparison
extend the \(E_j\) identity across \(E_i\); its surviving terms are
ordinary polynomial sections.
Thus two nonzero \(t_j\)'s force all four bases to be elliptic.
The nonsquare scalar case is excluded by the nonreal flex comparison in §6.

## 3. All four norm scalars squares: descent and the finite pole

Now impose \(t_i=0\) for all \(i\), so that after the displayed translation
\(\lambda_i=x_i^2\). Set \(F_i=G_i/x_i\) and \(J_i=\sqrt{\Delta_i}L_i/x_i\),
taking the Laurent germ at an unramified infinity. Then \(P=F_i^2-J_i^2\),
with \(F_i\) top \(A\), \(J_i\) growth at most four, and the denominator
of \(F_i\) only \(x_i\). Higher terms of a Laurent germ are compared in
the homogeneous Fermat ring localized at \(X_i\). All statements
of restriction to \(E_j\) below use \(j\ne i\) and so have no
denominator there.

Let \(r\le8\) be the highest remaining degree of \(P-P_0^2\).
If some \(J_i^2\) has greater degree, its leading square would be
\(2A(F_i-P_0)_{\rm top}\). After localizing \(X_i\), this forces
the leading form of \(L_i\) to contain the three other coordinate
divisors and all the lines of \(S=0\), hence to have degree at
least four. This contradicts (3). If all \(J_i^2\) have smaller
degree than \(r\), the leading residual is \(2A(F_i-P_0)_{\rm top}\)
for every head, hence is divisible by \(A\) globally; add its
quotient by \(2A\) to \(P_0\) and lower \(r\). The process cannot
end in an exact square since the same strict comparison rules out
every nonzero \(J_i\). Thus there is an active head, with
\(r\) even and \(r\in\{0,2,4,6,8\}\).
For an active head the top of \(J_i^2\) is
\(a_i X_i^{2m_i-2} W_i^2\), with \(W_i\) homogeneous of degree
\(r/2+1-m_i\). At each \(E_j\) different from \(i\) it is the
negative of the common residual; a strict head gives zero there.
At one of the other two coordinate triples, compare with that
triple's own head to get the corresponding three zeros in
\(W_i|_{E_j}\). Comparing both gives six zeros. For \(r\le4\)
this forces \(W_i|_{E_j}=0\) for each \(j\ne i\), impossible
at its degree at most one.

For \(r=6\), a strict head would force \(S\) to divide the residual.
Then for an active head \(W_i\) vanishes also at the third rational
flex on \(E_j\) not in the two requisite triples: restrict to the
line of \(S\) through that flex, where the \(A\)-term vanishes.
This is again impossible at degree at most two. With all heads active
they are all elliptic, and the six zeros give
\(\sqrt{a_i} W_i=\sum_{j\ne i}p_{ij}\prod_{k\notin\{i,j\}}X_k\).
The \(p_{ij}^2\)'s for fixed \(j\) are independent of \(i\ne j\)
by restriction to \(E_j\). On any \(S\)-line write the four
coordinates in order \(a,b,c,d\) as \((s,-s,t,-t)\).
All four polynomials \(X_i\sqrt{a_i}W_i\) have the same square.
Their \(st^2\) coefficients for \(i=a,b,c\) are
\(-p_{ab},p_{ba},p_{ca}-p_{cb}\). The first two squares show
the common squared entries in columns \(a,b\) agree, say \(p^2\).
Then the square of the third is either zero or \(4p^2\), forcing
\(p^2=0\). Vary \(a,b\) to contradict activity.

It remains that \(r=8\). The restriction \(R_8|_{E_j}=0\) in (4)
forces \(W_i|_{E_j}=0\) for every \(j\ne i\); hence
\(W_i=\gamma_i S_i\), \(m_i=2\). On an \(S\)-line the residual
is nonzero and cannot belong to any strict head. Thus all four
are elliptic with \(a_i\gamma_i^2=\Gamma\ne0\) common. The degree-eight
section \(R_8+\Gamma\Pi^2\) is divisible by \(A\), so absorb its
quotient by \(2A\) into \(P_0\). We now have
\[
 P_0=A+a\Pi+R_3,\quad F_i-P_0=O_{\deg}(2),\quad
 J_i=\sqrt{\Gamma}\Pi+C_i^{(3)}+O_{\deg}(2).
\]
The degree-three term \(C_i^{(3)}\) is polynomial: it comes from
\(X_i(L_i)_2\) and a multiple of \(S_i\). In fact it is a linear
combination of the four \(S_j\). To see this, compare degree seven
in \(P-P_0^2+\Gamma\Pi^2\); by using all heads its section is
divisible by \(\Pi\). Choose that representative. At degree six on
\(E_j\), \(j\ne i\), the only surviving term is
\(-[C_i^{(3)}|_{E_j}]^2\) (both \(A\) and \(a\Pi\) vanish).
After translating the ambient cubic can have a linear deformation;
this does not change the assertion: the degree-seven identity
has a factor \(\Pi\) after localizing \(X_i\), and its correction
on replacing the homogeneous Fermat polynomial by the actual score
is still divisible by \(\Pi\). On \(E_j\) each participating
\(C_i^{(3)}\) has the additional factor \(X_i\), since its
\(S_i\) term vanishes there. The equality of squares therefore
forces all three coordinate triples in its divisor, giving a
multiple of \(S_j\). On \(E_i\) it is already a multiple of \(S_i\).
These four restrictions determine the cubic section.

At \(x_i=0\), \(L_i(0,Y)\) has top \(\gamma_i S_i\).
This place is unramified on \(B_i\). Otherwise the anti term in
(2) has local valuation one, the invariant terms have even orders,
and the two conjugate minima give poles of total order at least six
in \(q_i q_i^\sigma=P/x_i^2\), whose pole order is at most four
at a ramified place. Unramified, one branch has an exact double pole
of \(q_i\) and the other no pole. Indeed both double poles
contradict the same norm calculation; both non-double would force
\(L_i(0,Y)=0\). There can be no other finite poles by (2).
The unique pole point \(p_i\) is rational because all the
coefficients and the normalization in (2) are rational over the
base; the two geometric places would otherwise be interchanged.
At that pole \(\lim x_i^2 q_i\) is a nonzero scalar times \(L_i(0,Y)\)
and has top \(\gamma_i S_i\): the numerator on the other sheet
is zero.

The limiting cubic is tri-affine. Indeed normalize its top to
\(S_i\). In \(q_i=(F_i+J_i)/x_i\) each pure quadratic coefficient
has finite limits at the two infinities and these agree: the
only possible opposite limit would come from an \(X_iY_j^2\)
term in \(C_i^{(3)}\), of which there is none. The function
\([S_i]q_i-x_i-a\) has distinct limits at the two infinities,
namely \(\pm\sqrt{\Gamma}\), and at most the single double finite
pole. On an elliptic curve \(L(2p_i)\) has dimension two, so the
subspace with equal values at the two infinities consists only
of constants. Thus the pure quadratic coefficients have zero
pole residue as asserted.

Denote the resulting rational tri-affine cubic by \(R_i(Y)\),
and set \(C_i=\{R_i=0,\ \sum g(Y)=H-g(h_i)\}\), in the true
depressed coordinates, where \(h_i\) is the rational physical
\(x_i\) read in the old unshifted gauge. Converting back from the
temporary translation preserves the tri-affine cubic and its top.
The generic head curve over \(B_i\) specializes to \(C_i\) at \(p_i\)
by the normalized pole equation. All geometric components are
generically reduced: they meet \(t=0\) in some of the nine simple
zeros of \(S_i\) on \(E_i\). Their normalizations still have
maps to all the other \(B_j\). Explicitly, the rational base map
from the generic curve extends over the horizontal function
field and its proper target over the DVR at each generic
component (on the normalized blown-up surface); its residue
map reads the actual raw \(x_j\). The generic residue field
is unchanged: the displayed family is reduced and smooth in
a transverse parameter at the generic component, hence its
DVR is already normal there. This avoids assuming that a
birational equivalence of generic members freely specializes.
For a degree \(e\) component having \(m_j\) of the three
\(X_j=0\) flexes, that raw map has pole degree \(e-m_j\) by the
simple boundary. If this is positive it is even, since it
factors through \(B_j\).

## 4. The finite residue is integral, or a rational branch is already present

Every other \(B_j\) is elliptic, so a rational component is impossible
as soon as one raw coordinate is nonconstant. Degrees one and two are
rational; a nonplanar degree-three integral curve in \(\mathbb P^3\)
is a twisted cubic and is also rational. A degree-three planar
component must have one infinity zero in each coordinate triple,
by the \(e-m_j\) parity. Its plane is a Hesse plane
\(a y+b z+c w=d\), with \(a^3=b^3=c^3\ne0\): the line through
the three flexes has coefficients of this form. If the direction is
rational, normalize the plane to \(y+z+w=d\), and then \(d\in\mathbb Q\)
since the whole plane curve is Galois invariant (or directly since
its quartic profiles must be rational, as below). The identity
\[
           (y-d)(z-d)(w-d)=(K-d^3-\kappa d)/3,\quad K=H-g(h_i),
\]
gives a rational branch at \(y=d\) after projecting to any pivot:
if the right side is zero the component would split, and otherwise
the quadratic discriminant of the two remaining values has a
simple pole there. The projection is birational to \(B_j\) since
its raw degree is two.

Here are the coefficient checks also covering possibly nonrational
Hesse planes. Normalize the pivot coefficient to one, \(b^3=c^3=1\),
let \(D=d-y\), \(M_0=b^{-1}+c^{-1}\). Substitution of \(u=bz\),
\(w=c^{-1}(D-u)\) in the score yields quadratic discriminant
\[
 -3D^4-6\kappa M_0D^2+12D(K-y^3-\kappa y)
                      +\kappa^2(b^{-1}-c^{-1})^2.                    \tag{5}
\]
Leading coefficient is nine. Its monic \(y^2,y\) coefficients
are \(-2d^2+4\kappa/3-2\kappa M_0/3\) and
\(4(d^3-K+\kappa d(M_0-1))/3\). They are rational: the projection
has the same quadratic field as \(B_j\) and is elliptic,
so the quartic discriminant is already squarefree. For the rational
direction \(M_0=2\), either \(d\) is rational or the identities give
\(d^2=-\kappa\) (since \(d^3+\kappa d\) is rational). In the latter
case there is a conjugate plane with offset \(-d\) and the **same**
three boundary flexes. Distinct components cannot share a simple
boundary point, so this case is impossible. This simple-boundary
argument also proves rationality of the offset whenever the
direction is rational.

If exactly two coefficients coincide, take direction \((1,1,\zeta)\)
with \(\zeta^3=1,\zeta\ne1\). The two pivot gauges have
\(M_0=-\zeta,2\zeta\) and offsets \(d,d/\zeta\). Rationality of both
quadratic coefficients gives \(d^2=\kappa(\zeta-1)/3\). For
\(\kappa\ne0\), rationality of the first linear coefficient would
make \(d(2+\zeta)\) rational, whose square is
\(\kappa(\zeta^2-1)\), contradiction. For \(\kappa=0\) one obtains
\(d=0\), and (5) has a rational branch at zero (or it is not
elliptic). With all directions distinct the gauges have \(M_0=-1\).
The two offsets \(d,d/\zeta\) both have rational squares, hence
\(d=0\). The conjugate Hesse plane uses the complementary nonreal
point in each coordinate triple. Removing the two plane sections
from the class-three complete intersection leaves another
plane section, through the three rational flexes, already paid.

If reducible with no cubic component, the only split is \(4+5\);
these two components are individually rational over the ground
field by uniqueness of the degrees. The degree-four boundary
partition is \((2,2,0)\) by evenness, and each selected pair is a
nonreal conjugate pair. For a pivot with \(m_j=2\), the raw degree
is two; this component is birational over \(\mathbb Q\) to \(B_j\)
and gives infinity squareclass \(-3\). The degree-five partition
is \((1,1,3)\), and a pivot with \(m_j=3\) has degree two with
two rational infinity points, giving a square infinity squareclass
on its \(B_j\). This contradicts the common \(a_j\gamma_j^2=\Gamma\).
Thus in the unpaid cases \(C_i\) is geometrically integral of degree
nine. In particular for all its pivots its raw degree is six
and its map to \(B_j\) has degree three.

## 5. An elliptic intermediate forces symmetry, then a rational branch

Fix a physical raw pivot \(y=x_j\) on \(C_i\), and call the other
two variables \(z,w\). Its equation is
\[
 (y+r)(z+s(y))(w+t(y))=(y+r)c(y)
\]
where \(s,t\) are affine divided by \(y+r\), and \(c\) is quadratic
divided by \((y+r)^2\). All coefficients are rational. For
\(y\ne-r\) and \(c\ne0\), put \(Z=z+s\), \(W=w+t\). Eliminating
\(W=c/Z\) from the true score gives the monic polynomial
\[
 Z^6-3sZ^5+(3s^2+\kappa)Z^4+B Z^3
        +(3t^2+\kappa)c Z^2-3tc^2Z+c^3,\quad B=g(y)-K-g(s)-g(t).
\]
At a branch value of \(B_j\) all indices of the raw projection
on the normalization are even, so this polynomial must be a
square. This implication does not require smooth fibres: local
intersection length for the Cartier divisor \(y=y_0\) equals
the sum of the actual branch indices; there are no roots at
\(Z=0\) or at infinity here. Write the square as
\((Z^3+aZ^2+bZ+d_0)^2\), choose \(v\) so that \(c=v^2,d_0=v^3\),
and compare the two coefficients at each end (or invert \(Z=c/W\)).
One obtains
\[
 3s^2+4\kappa=-12tv,\qquad 3t^2+4\kappa=-12sv.
\]
Thus either \(s=t\) or
\[
                  (s+t)^2=16c,\qquad 3(s^2+st+t^2)+4\kappa=0.        \tag{6}
\]
When \(c=0\), the two lines \(ZW=0\) give two cubic score
equations. An even fibre requires that their common corner is
on the score (otherwise each component line contributes odd
total length), and each remaining quadratic of the two cubic
equations has vanishing discriminant; otherwise a noncorner
simple root would have odd length. In particular \(s^2=t^2\).
A branch at \(y=-r\) is rational and is already paid.

Suppose no branch of \(B_j\) is rational. If the two rational
functions \(s,t\) are distinct, their equality occurs only at
one rational value or nowhere. Similarly \(s=-t\) can only
occur at a rational value unless \(s+t\) vanishes identically.
In that exceptional case (6) precludes all ordinary branch
values, and \(c\) can have at most two zeros (it cannot vanish
identically for an integral degree-nine residue).
Otherwise there are no \(c=0\) branch values. If \(s,t\) are
not both constant, the second equation in (6) is a nonzero
quadratic in \(1/(y+r)\), since its leading coefficient is
positive definite over the reals. It supplies at most two
values. If both are constant, \(c\) is a nonconstant affine
function of \(1/(y+r)\) (a constant \(c\) would factor out
\(y+r\) from \(R_i\)); the first equation supplies at most
one rational value. None of these options gives the required
four finite geometric branch values of the elliptic base.
Therefore \(s=t\) identically. Applying this at all three
pivots means that \(R_i\) is symmetric in \(y,z,w\).

Now swap \(z,w\) on the actual symmetric curve. This automorphism
preserves \(y\) and the unique quadratic intermediate field
\(B_j\): two distinct quadratic subfields would give a
degree-four compositum inside an extension of degree six.
It acts nontrivially on the intermediate, since its own fixed
field has degree three over the raw \(y\)-field. The rational
Fermat flex \([y:z:w:t]=[0:1:-1:0]\) is fixed by the swap.
It is a single smooth point on \(C_i\) by the simple boundary;
at this point \(y\) has the finite rational value \(-r\), as
seen by dividing the local \(R_i\) equation by \(zw\).
Its image on \(B_j\) is fixed by the deck automorphism, giving a
rational branch at \(y=-r\), contradiction. This completes the
stationary class-ten all-square-scalar exclusion and no other
unpaid class.

**Still open at this threshold:** stationary class-ten nonsquare scalars, the class-nine four-active residual, lower classes with twelfth heads, and unconditional supply of
any cut. The [regression](../experiments/original_d9_d10_stationary_twelfth.py) only checks the algebra of the finite
reduction, not these missing cases and not the proof of lifting
or specialization.


## 6. The nonsquare stationary scalars: a true nonreal flex comparison

Continue the stationary order \((2,2,2,2)\) from §2 and suppose
some \(t_k\ne0\). We do **not** assume anything about its sign,
squareclass, or whether other scalars are squares. Choose distinct
\(i,j\) other than \(k\). From (4), both \(B_i,B_j\) are elliptic.
For either such head \(h\) write the degree-four anti component
of \(J_h=\sqrt{\Delta_h}L_h/\sqrt{\lambda_h}\) as \(V_h\).
It has a factor \(X_h\) because \(\deg\Delta_h=4\). At every
\(E_e\), \(e\ne h\), (4) gives \(V_h^2=-t_e(S_e S)^2\).
On an integral Fermat elliptic curve equality of squares gives
one of the two constant signs, so
\[
 V_h=S\sum_{e\ne h}p_{he}S_e+\gamma_h\Pi,\qquad p_{he}^2=-t_e.          \tag{7}
\]
Indeed subtract those matching restrictions; the residual
vanishes on the three other coordinates and still contains
\(X_h\), so it is a multiple of \(\Pi\). We work over the
algebraic closure of the constant field here. All \(p,\gamma\)
are algebraic constants, not functions of the head.

In the translated gauge of §2, \(F_h=G_h/\sqrt{\lambda_h}\)
has highest terms \(A+a\Pi\). Since
\(q_h=(F_h+J_h)/\sqrt{\lambda_h}\), at either infinity of \(B_h\)
one has, with the sign of \(\sqrt{\Delta_h}\) encoded by \(\sigma\),
\[
 q_h=S_h S+aS_h+\sigma\left(S\sum_{e\ne h}p_{he}S_e/X_h+
                  \gamma_h S_h\right)+O_{\deg}(2).                 \tag{8}
\]
The term \(O_{\deg}(2)\) means a coefficient of \(Y\)-degree \(m\)
grows at most as \(x_h^{2-m}\) at that infinity; compare Laurent
germs in the monic score gauge. The displayed polynomials
need no pure cube reduction. The expansion of \(1/\sqrt{\lambda_h}\)
differs from \(1/x_h\) in degree \(-3\), so its correction to
the degree-five leading form is included in the error.
The height grading follows directly by rescaling \(Y=x_h\widetilde Y\)
in the monic integral score quotient as in §2. It is valid
even for coefficients with poles at the finite roots of \(\lambda_h\).

For \(h=i\), the exact cubic-in-\(Y\) coefficient section is
\[
 [q_i]_3 = x_i S_i+aS_i+
 u_i\left(S_Y\sum_{e\ne i} p_{ie}\prod_{b\notin\{i,e\}}Y_b
                                     +\gamma_i S_i\right),          \tag{9}
\]
where \(S_Y\) omits \(X_i\), and \(u_i\in\overline{\mathbb Q}(B_i)\)
has limits \(+1,-1\) at the two infinity places. Here is the
reason that (9) is exact rather than a formal asymptotic. From
the coefficient valuations in (2), the finite pole divisor of
\(q_i\) on \(B_i\) has degree at most two: both minima are
nonpositive (fixed normalized boundary), their sum is bounded
below by \(-v(\lambda_i)\), and summing over all finite places
counts each pole twice. A cubic coefficient after removing
\(x_i S_i\) is bounded at both infinities by (8), and lies in
the corresponding \(L(D)\) of degree at most two. Since
\(p_{ik}\ne0\), the two cubic limiting vectors differ: test
their difference on \(Y_k=0\) at a nonreal flex, where
\(S_Y \prod_{b\notin\{i,k\}}Y_b\ne0\). Hence \(L(D)\) contains
a function with distinct limits, and on the elliptic curve
its dimension is exactly two. Normalize the nonconstant
function to limits \(+1,-1\), and (9) follows coefficientwise
from the two evaluations. In particular \(u_i\) is not a
rational function of \(x_i\), even after algebraic closure.

Now restrict the true normalized surface to the **generic**
fibre over the head \(B_i\). At a nonreal flex of its fixed
boundary with \(X_k=0\), choose the coordinates
\((Y_j,Y_\ell)=(1,r)\) on the boundary, \(r^3=-1,\ r\ne-1\).
The point on this curve is simple and smooth, since \(D_i\)
has a simple transverse boundary zero there. Use \(t\) as a
uniformizer, so \(x_j=1/t\), \(x_\ell=r/t+O(1)\), and \(x_i\)
is fixed in the ground function field. The first jet of the
quartic boundary in \(Y_k\) is \(r(1+r)Y_k\).
The first subleading coefficient in (9) at the point is
\(r(1+r)p_{ik}u_i\). Changes of the solved ambient Fermat
coordinate with \(t\), including from translating the score,
do not change this first jet because the leading boundary has
the factor \(Y_k\). Consequently
\[
                   x_k=Y_k/t\longrightarrow -p_{ik}u_i.            \tag{10}
\]

At that same normalized branch \(x_j\) has its simple pole
and the image lies at a single fixed infinity of \(B_j\), with
its sign \(\sigma\) in (8). The curve is contained in the true
quartic equation for head \(j\): the Stein map to \(B_j\) on
the original surface restricts to the generic \(i\)-curve,
and extends on its normalization. Evaluate (8) on this
branch and divide by \(x_j^2\). The displayed terms contribute
\[
       r(1+r)\big[x_i x_k+
                      \sigma (p_{ji}x_k+p_{jk}x_i)\big].
\]
Indeed \(S_j=x_i x_k x_\ell\), \(S/x_j\to1+r\); among the
three other \(S_e/X_j\) only \(x_k x_\ell\) and \(x_i x_\ell\)
survive after dividing by \(x_j\). The error contributes an
algebraic constant depending on \(r\) and the infinity sign:
any factor of the finite coordinates \(x_i,x_k\) decreases
the above growth by at least one. The \(aS_j,\gamma_j S_j\)
terms have lower growth and vanish. Thus (10) gives an
identity of the ground function field
\[
         -p_{ik}(x_i+\sigma p_{ji})u_i+\sigma p_{jk} x_i
                    =\text{algebraic constant}.
\]
Since \(p_{ik}\ne0\) and \(x_i\) is transcendental, this
makes \(u_i\) rational in \(x_i\), contrary to its distinct
two limits. This pays every nonsquare stationary scalar case,
including when just one \(t_k\) is nonzero. No assumption on
rational branch roots, squareclass, or a chosen finite pole
profile has been used in this comparison.

With §§1c–1d, §6 and the all-square proof, **all class-ten
survivors are now paid**, and §§1–1b pay class nine. The smaller
classes that can now carry twelfth components still need work; in particular the established uniform supplied
threshold remains \(1/12\). The scalar moment itself remains open.
