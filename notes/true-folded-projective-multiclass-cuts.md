# Projective multi-factor classes of the two actual diagonal centers

A single power-class test on a product of several actual center factors
has an arbitrarily small fixed-power completion exponent. The atom is
not a shifted cubic sixth estimate. It is a projective Kummer curve in
two **real primitive diagonal centers**, plus the original native
\(p,q\) congruence on those centers. All count bounds retain the true
scalar score. Neither the values nor the classes of the corrected center
score need match on the two compared squares.

Use the [true folded notation](true-rectangle-diagonal-center-norm-and-gcd.md).
For an actual square write
\[
  A=a+d,\ B=b+c,\ S=d-a,\ T=b-c,\quad
 4D=\Phi_k(A)-\Phi_k(B)+3AS^2-3BT^2,\quad
 \Phi_k(X)=X^3+4kX .
\]
Keep the original nonzero actual score \(D\), closure \(A-B\ne0\),
and center norm \(N=3AS^2-3BT^2\ne0\); their excluded sectors have
separate bounds. Let \(g=\gcd(|A|,|B|)\), \(I=A/g,J=B/g\), and
\(F=I^2+IJ+J^2\). Then \(g\mid4D\) and \(\gcd(I,J)=1\).
The genuine congruences give
\[
           K=pq/\gcd(pq,g)\mid I-J ,\qquad gK\ge pq .
\]
The harmless fixed primes \(2,3\) in \(K\) may be omitted. No
largeness of a true square divisor of \(A,B,S,T\) is assumed.

## 1. Two types of actual selector

Fix \(m\ge2\), and a bounded nonempty collection of forms
\(L_j(X,Y)=a_j X+b_jY\), \(1\le j\le t\), with integer coefficients of
polynomial height and pairwise nonproportional nonzero coefficient
vectors. Consider either of these true tags:
\[
 \begin{split}
 \mathcal R_1 &=(A^2+AB+B^2)\prod_{j=1}^t L_j(A,B),\\
 \mathcal R_2 &= AB\prod_{j=1}^t L_j(A,B)
             \qquad(a_jb_j\ne0\text{ for all }j).
 \end{split}
\]
A zero linear factor is dealt with separately: it fixes the primitive
center ratio, hence \((I,J)\) up to sign. The actual \(g\mid4D\) and
the nonzero binary center norm then give a divisor-size completion.
Assume the selected product is nonzero.

For fixed named bank, nonzero actual \(D\), and one prescribed rational
\(m\)-power class of either tag, the genuine fibre is
\[
 \boxed{\qquad
 O_{m,t,\eta}\!\left(M^\eta\left[
               1+\left(\frac{M}{P Q}\right)^{2/m^{t+1}}
                                \right]\right).
          \qquad}                                      \tag{1}
\]
This remains uniform when the coefficients are chosen after one
whole other actual square in a comparison. Constants may also depend
on their fixed polynomial height exponent and the physical height
constant for the roots.

For example, \(m=3,t=1\) applies to \(A(A^2+AB+B^2)\) and
\(AB(A-B)\), with true per-score cap about \(n^{1/3}\) at
\(M\asymp n^2,P=n^a,Q=n^{1/2+\beta}\). With \(t=2\),
\(AB(A-B)(A+B)\) has per-score cap about \(n^{1/9}\).
More generally the exponent can be made arbitrarily small by choosing
a larger **fixed** number of distinct forms. It is not a bound after
summing all represented power classes.

## 2. The true cores separate before any parameterization

After choosing the divisor \(g\mid4D\), the supplied class of
\(\mathcal R_1\) is the class of \(F\prod L_j(I,J)\) twisted by the known
\(g^{t+2}\); similarly for \(\mathcal R_2\) it is that of
\(IJ\prod L_j(I,J)\) twisted by the known \(g^{t+2}\).
The centers \(I,J\) are primitive.

For \(\mathcal R_1\) use the fixed nonzero conductor
\[
       \prod_{i<j}(a_i b_j-a_j b_i)
       \prod_j(a_j^2-a_jb_j+b_j^2).
\]
If a prime divides two distinct linear factors, their determinant
times both \(I,J\) vanishes mod that prime, hence it divides the
conductor. If it divides \(F\) and \(a_j I+b_jJ\), with \(a_j\)
a unit, substitution shows it divides \(a_j^2-a_jb_j+b_j^2\).
If \(a_j\) is not a unit and \(b_j\) is, then \(J=0\) in the
residue field, contradicting \(F=0\) on a primitive pair.
If both coefficients vanish, the prime already divides the conductor.
For \(\mathcal R_2\) just include the two forms \(I,J\) when
taking all pairwise determinants. Thus outside the respective
conductor at most one factor contributes a valuation at each prime.

It follows that a prescribed rational \(m\)-power class of either
product gives \(M^{o(1)}\) possibilities for signed individual
\(m\)-free cores of all its primitive factors: at each prime of the
known product core choose its originating factor; at conductor
primes allow all bounded residue exponents independently; elsewhere
all exponents are zero mod \(m\). The conductor and all supplied
classes that could be realized have polynomial height. The signs
require only boundedly many choices. All this separates **classes**,
not individual values of any of the factors.

## 3. Two genuinely small primitive parameters

For \(\mathcal R_1\), fix the admissible core of \(F\) and use the
[primitive Eisenstein power factorization](true-folded-center-score-powerclass-codes.md#1-one-actual-corrected-center-score-class-pins-an-eisenstein-form):
in \(\mathbb Z[\omega]\),
\[
                 I-J\omega=\gamma(X+Y\omega)^m
\]
for a divisor-size menu of \(\gamma\)'s. In more detail the conjugate
ideals of the primitive left side share no prime except above 3, inert
primes are absent, and the common directed valuation outside the fixed
core is divisible by \(m\). The generator \(\gamma\) and its six possible
unit factors can be fixed before counting. Since its nonzero integer
norm is at least one, \(|X|,|Y|\ll H^{1/m}\) for \(H\asymp M/g\).
Also \(\gcd(X,Y)=1\), since a rational common prime would divide both
\(I,J\). For each \(j\), its own known core gives
\[
                  P_j(X,Y)=d_j Z_j^m,                     \tag{2}
\]
where \(P_j\) is the true coordinate projection
\(L_j(I,J)\) of \(\gamma(X+Y\omega)^m\). Over an algebraic closure
it is a linear combination of the independent linear forms
\(X+Y\omega\) and \(X+Y\bar\omega\) to the \(m\)-th power, with
both coefficients nonzero. Indeed any nonzero rational linear
functional on the Eisenstein field is a trace against a nonzero
element; its two conjugate coefficients are both nonzero. It follows
that \(P_j\) has exactly \(m\) simple projective roots. The root sets
of distinct \(P_i,P_j\) are disjoint: simultaneous zero would force
\((I,J)=(0,0)\) over the algebraic closure, and hence both independent
linear forms zero.

For \(\mathcal R_2\), the separate cores of \(I,J\) directly
give \(I=d_I X^m,J=d_JY^m\) with primitive \((X,Y)\) in the same
size range. Now \(P_j=a_jd_I X^m+b_jd_JY^m\). The nonzero
\(a_j,b_j,d_I,d_J\) and the pairwise determinant hypothesis give
exactly the same simple, disjoint projective root property.
All \(Z_j\) in (2) have at most a polynomial-height bound; they
do **not** need the same small bound as \(X,Y\).

At every prime \(\ell>3\) of the actual \(K\), the binary
degree-\(m\) polynomial for \(I-J\) is not zero modulo \(\ell\).
For \(\mathcal R_1\) the primitive identities
\(\gcd(I-J,F)\mid3\) and \(\ell\mid I-J\) make the norm of \(\gamma\)
a unit. The two Eisenstein embeddings over \(\overline{\mathbb F}_\ell\)
are independent, and the functional \(I-J=\operatorname{Tr}(-\omega
(I-J\omega))\) has two nonzero coefficients there. The two pure powers
cannot cancel identically. For \(\mathcal R_2\), both \(I,J\) and hence
\(d_I,d_J\) are units at every such \(\ell\), by primitivity and
\(I\equiv J\pmod\ell\). Thus at each native prime there are at most
\(m\) projective roots for \((X:Y)\); the primitive pair is nonzero
modulo that prime. Each root condition is one homogeneous linear
congruence. The two original congruences put \((X,Y)\) in a union
of at most \(m^2\) true integer lattices of index \(K\) (up to the
fixed factor from omitting 2 and 3). CRT gives the index, not merely
a number of residue rows.

## 4. The eliminant and the rectangular point count

Set \(d_0=m^t\) and \(U=\sum_{j=1}^t Z_j\). Over
\(\overline{\mathbb Q}(X/Y)\), the radicals from (2), after division
by \(Y\), give an extension of degree \(d_0\).
To see this directly, at a simple root of the next \(P_j\) none
of the prior \(P_i\) vanish. Their Kummer extensions are unramified
there: in the completed local field of characteristic zero with
algebraically closed residue field, the prior functions are units
with \(m\)-th roots by power series/Hensel lifting. But the next
radicand has valuation one, so adjoining its \(m\)-th root has
degree \(m\). Every step works at a distinct root, using a generic
affine chart if one is at infinity. The joint extension is Galois
with independent multiplications by \(m\)-th roots of unity.
A sum of the radicals is primitive: for each \(j\), average against
its own character in this Galois group. These orthogonal projections
show that a nontrivial tuple of root-of-unity multipliers cannot
fix the sum. Thus the homogeneous eliminant
\[
     G(X,Y,U)=\prod_{\boldsymbol\xi\in\mu_m^t}
                   \left(U-\sum_j\xi_j Z_j\right)
\]
is irreducible over the rational function field in the projective
base. Its coefficients are polynomials in the \(Z_j^m=P_j(X,Y)/d_j\):
the product as a formal polynomial in \(Z_j,U\) is invariant under
every independent root-of-unity multiplication, so each \(Z_j\)
exponent is a multiple of \(m\). It is also invariant under the
Galois action on the roots of unity, hence has rational coefficients.
Consequently \(G\), after clearing fixed denominators, is a
homogeneous integral plane curve of degree \(d_0\) with nonzero
constant coefficient on \(U^{d_0}\). Irreducibility over the function
field, together with this leading coefficient, implies absolute
irreducibility as a plane equation: a factor independent of \(U\)
would divide the nonzero constant leading coefficient. The projection
from the original radicals to \(U\) has fibres of size at most
\(m^t\), including exceptional directions.

In one native lattice use a standard reduced integral basis, with
successive scales \(\lambda_1\le\lambda_2\) and
\(\lambda_1\lambda_2\asymp K\). Writing
\((X,Y)=V_1 \boldsymbol v_1+V_2\boldsymbol v_2\) gives
\(|V_i|\ll H^{1/m}/\lambda_i\). If the upper bound for \(|V_2|\)
is below one, only the first lattice line occurs and the primitive
\((X,Y)\) give at most two vectors. Otherwise use the box with
side bounds \(B_i\asymp H^{1/m}/\lambda_i\) (enlarged to at least
one by a fixed factor), and a bound \(B_U\ge1\) for \(|U|\).
The new triples \((V_1,V_2,U)\) are primitive because a common prime
of \(V_1,V_2\) would divide \(X,Y\). The integral basis substitution
preserves irreducibility and the coefficient of \(U^{d_0}\).

Apply [Heath--Brown, *The density of rational points on curves and
surfaces*, Theorem 3, (1.8)](https://arxiv.org/pdf/math/0405392#page=3).
It bounds the primitive points on an irreducible degree-\(d_0\)
plane curve in this rectangular box by
\[
        O_{d_0,\epsilon}\big((B_1 B_2 B_U)^{1/d_0+\epsilon}
                                 \mathcal T^{-1/d_0^2}\big),
\]
where \(\mathcal T\) is the maximum of the **box-scaled monomials**
with nonzero coefficient. We use the general clause, not a
nonsingularity hypothesis for the projection curve. Its leading
monomial \(U^{d_0}\) gives \(\mathcal T\ge B_U^{d_0}\);
this cancels the entire main factor in \(B_U\), even when the
chosen \(a_j,b_j\) have polynomial height. The remaining bound is
\[
            M^\eta\left(1+\frac{H^{2/(m d_0)}}{K^{1/d_0}}\right).
\]
Because \(m\ge2\), \(K^{1/d_0}\ge K^{2/(m d_0)}\), and
\(gK\gg PQ\). This proves (1) after the divisor menus and the
nonzero actual binary norm completion in \((S,T)\).
No coordinate of the original score was divided by a candidate
class representative; all score completions use the exact real \(D\).

## 5. Actual off-class pair counts and adaptive private supports

Let \(\theta=2/m^{t+1}\). Across all true banks, a whole first
square costs \(O(M^\eta n^4/(P Q))\). An adaptive menu of \(J_0\)
possible classes of the partner's tag therefore costs
\[
 O\!\left(M^\eta J_0\frac{n^4}{P Q}
                   \left[1+(M/(P Q))^\theta\right]\right).       \tag{3}
\]
The coefficients may be prescribed from the first actual square;
the score is its actual \(D\), and all coefficients are fixed before
counting the partner. In particular (3) applies to the same class
of one of the displayed products even when the corrected scores
\(A^3-B^3,(A')^3-(B')^3\) lie in different classes. For a fixed
class map chosen once per bank and score, the nonnegative sum
of squares of its tagged Fourier phases integrates to at most
(3) with \(J_0=1\), by exact score orthogonality. This transports
the equal-class cut to arbitrary adaptive measurable prime/phase
masks; multiplying by a bounded-degree comparison graph chosen
independently of score works by pointwise AM--GM. The adaptive
menu chosen after a first actual fold is only a true tuple bound.

With \(M\asymp n^2,P=n^a,Q=n^{1/2+\beta}\), the ratio of (3) to
\(B_4=n^{6+2\delta}/(P^5 Q^4)\) is at most
\[
 M^\eta J_0
     n^{-1/2-2\delta+4a+3\beta+(3/2-a-\beta)\theta}.
\]
In particular \(m=3,t=2\) gives cap about \(n^{1/9}\) and a
global ratio with leading fixed gain \(n^{-7/18}\) before the small
parameters and menu factor. A fixed depth of the product can give a
menu budget arbitrarily close to \(n^{1/2+2\delta-4a-3\beta}\).

Here is one adaptive inverse formulation. At fixed \(D\), expose
\(t\) true squares with distinct primitive center ratios \(I_i/J_i\)
and choose
\[
                    L_i(I,J)=J_i I-I_i J .
\]
These are true nonproportional lines and polynomial-height integer
coefficients. A ratio itself has divisor-size occupancy at this
score by \(g\mid4D\) and fixed center completion, so taking a fixed
number of distinct ratios from a rich fibre is allowed. Use either
tag above (all coefficients of these lines are nonzero on the
common-sign piece). For any known nonzero polynomial-height integer
\(U_0\) attached to the already exposed squares, there are at most
\[
 O\!\left(M^\eta Z[1+(M/(P Q))^\theta]\right)
\]
partner squares for which the \(m\)-core of the selected product
outside \(U_0\) is less than \(Z\). Enumerate that literal outside
part, all class exponents at primes of \(U_0\), and apply (1).
Zero determinants cost only divisor-many completions for each
exposed line. The complement asserts actual fresh prime support
on the **product** of center norm/center values and all those
cross-direction determinants. No claim is made that it is on
a specific one of those determinants or that an interclass
comparison is forced by a generic large true energy.

[Exact finite regression](../experiments/true_folded_projective_multiclass_checks.py)
checks the native projective-root cap in split and inert prime fields,
and the monic degree-4 and degree-9 eliminants for two radicals. It
also exhibits two genuine eight-distinct native folds at the same
nonzero \(D\), with distinct rational square classes of corrected
scores, agreeing exactly in **both** two-line products for
\(L_1=A+2B,L_2=2A+B\). This is a nonempty comparison, not an
energy lower or an extraction of these tags from generic pairs.
