# A genuine-root coset bound and oblique rank-three face dispersion

This is a deterministic sufficient exclusion in the balanced-volume
carrier branch, not an inverse assertion that the branch is forced.
Unlike counting one fixed true chord, it correlates three facts: two
actual occupied score labels are a divisor-bounded chord, singular
p-adic root states impose congruences on the SAME coefficient vector,
and equal oblique-face indices force the SAME large-pitch score
residue inside a short interval on the high real root tail.

## 1. All score cosets in a balanced integer coefficient box

Suppose actual scores of a root set A lie in

    S = b + sum_{i=1}^r d_i [0,L_i-1],   W=prod L_i,   D=gcd_i |d_i|,

for fixed r and possibly nonproper presentation. For any positive
integer m, set u=m/gcd(m,D). Every one scalar residue class modulo m
contains at most

    O_{P,r,eta}(1 + M^eta W^{1/2} [u^{-1/(2r)} + L_min^{-1/2}])       (1)

distinct actual roots of A. For if t belong, their t² ordered
differences include O_P(t) zero ones; each nonzero difference has
O_P(tau(|z|))=O_P(M^eta) genuine representations since x-y divides z
and the fixed-gap polynomial is a nonconstant quadratic. There are at
least >>M^{-eta} t² distinct differences (for t above a polynomial-
independent constant). Every such difference is represented by one
coefficient tuple in the enlarged difference box with
sum_i d_i j_i=0 mod m. The least common multiple of the orders
m/gcd(m,d_i) is u, so some individual order is >=u^{1/r}.
Fix the other r-1 coordinates; this remaining j_i lies in one class
modulo its order. Thus the tuple count is O_r(W(u^{-1/r}+L_min^{-1})),
proving (1). More precisely replace the bracket before taking square
roots by min_i (gcd(m,d_i)/m + 1/L_i).
The coarse bound is meaningful when W=n^{2+o(1)}, L_min>=n^lambda
and D=n^{o(1)}: a true subset of n^{1-o(1)} cannot all have one
scalar residue modulo any m>=n^rho, fixed positive rho. Any particular
subpower collection of fixed moduli, each with its subpower collection
of prescribed residue classes, can be pruned jointly. This does NOT say
every true residue is individually absent or that one can union all M^C
choices for free.

## 2. Primitive oblique faces and singular-state pruning

For clarity use n^{o(1)} in the standard sequence formulation: M~n²,
W<=n^{2+o(1)}, at least n^{1-o(1)} roots (taking a subset of at most n),
all three L_i>=n^lambda for fixed lambda>0, D=n^{o(1)}. Strict fixed
power margins give the corresponding quantitative exclusions by taking
initial losses sufficiently small. From the established localized
Hughes--Wooley argument in notes/rank-two-integer-cubic-score-progression.md
(sec. 3; uses only the total volume in the low-root deletion, not rank two)
one retains n^{1-o(1)} monotone-tail roots at x>=n^{2-o(1)}.
Indeed Cauchy gives E8(A)>=|A|^8/O_r(W)=n^{6-o(1)}, and the initial
low interval [1,n^{2-sigma}] has E8<=M^eta n^{6-sigma} for any fixed
sigma>0. Apply Minkowski and then the divisor fourth + supremum bound
to preserve near-linear size. Use fixed sigma,eta smaller than the
desired margin. This does not promote lack of root counts at lower
density to a general result.

Fix any nonzero primitive a in Z^3 and any g>=1 such that all the d·k
with a·k=0 are multiples of g (equivalently d=lambda_0 a mod g,
by any integral vector with a·v=1). Let H be the number of occupied
*possible* face indices s=a·k over the original coefficient box; the
bound 1+sum |a_i|(L_i-1) suffices. Let Delta be an upper bound for the
physical score span on each such face. One may use
Delta<=2 inf_t sum_i |d_i-t a_i| L_i, or just bound true ranges.
Assume g polynomial in n; in a nondegenerate face this holds whenever
two distinct scores on that face differ by at most polynomial height.

On the high tail partition actual roots into the M^{o(1)} valuation
and horizontal-class states at the fixed modulus g, as in the translated
comb proof. One state still has n^{1-o(1)} actual roots. For the pure
cube let g'=(g,h^3), so all scores in that state are 0 mod g'.
For P' separable, g'=(g,h²) and P(x)=P(r0) mod g'. For the affinely
shifted cube use y=3a_lead x+b and the identity y³=c P(x)+c0;
multiple y³ of g' imposes a single residue of P(x) modulo
g'/gcd(g',c), a fixed-factor adjustment. By (1), g'=n^{o(1)} in the
near-linear state. This inference uses the whole carrier, independently
of how the oblique planes were presented. All roots with the same
scalar residue modulo g in that state belong to M^{o(1)} horizontal
classes of physical pitch >=g n^{-o(1)} (for an affine cube first
operate in its linearly transformed root variable).
Each face fixes the scalar residue modulo g. Real score spacing in
one such same-face/root class is >=n^{4-o(1)}g. Accordingly

    n^{1-o(1)} <= H n^{o(1)} (1 + Delta/(n^{4-o(1)}g)).              (2)

There is also n^{1-o(1)} <= H n^{o(1)} (1+M/g).
Thus with H=n^t, t<1 by a fixed margin, g=n^gamma, Delta=n^f,

    gamma <= 1+t+o(1),     f >= 5+gamma-t-o(1).                    (3)

This applies to any supplied plane and does not assume random or
independent generators. At D large one must retain the D in (1);
the already known near-maximal deletion for all scores in one
residue modulo D applies before using (2).

## 3. A genuinely oblique balanced numerical regime

Let p grow through primes, n=p^15, L=p^10, M~n², g=p^18=n^{6/5}.
Take consecutive Fibonacci numbers u,v each asymptotic in order to p^50
and choose R in [p^80,2p^80] such that R,R+gu,R+gv are pairwise
coprime. Such R exist: primes dividing guv prohibit R=0; primes
dividing v-u but not guv prohibit R=-gu. If a prime divides both
it divides g and the prohibition is already R=0. One class is excluded
per prime of guv(v-u), a polynomial-height integer. Elementary inclusion-
exclusion in this long interval gives T prod_p'(1-1/p')+O(2^{omega})
good values, with T~p^80, and the product is >=2^{-omega}=p^{-o(1)}.
Set d=(R,R+gu,R+gv) and use size L in all three axes. It is a proper
rank-three integer box: a zero difference first gives i+j+k=0 since
R>gL(u+v) for large p, then u j+v k=0 implies j=k=0, hence i=0.
Its physical diameter is of order n^6, so no short global range is
built in. Use M with an adequately large fixed constant if needed.
All three original coordinate faces have gcd one and physical width
of order n^6.

On the primitive oblique planes i+j+k=s, H=O(n^{2/3}), pitch g and
Delta<=gL(u+v)=O(n^{26/5}); the two residual normalized strides
u,v are large, distinct and coprime, with no short spurious exact/
tiny relation. In particular |u j+v k|>>u/L for nonzero |j|,|k|<=C L:
v/u=phi+O(u^{-2}), and |j+phi k|>>1/(|j|+|k|) by taking the quadratic
conjugate. The necessary threshold in (3) is
5+6/5-2/3=83/15, strictly larger than 26/5=78/15 by 1/3.
Hence near-linear cubic occupancy is excluded.

The bare minimum root pitch at g is only n^{2/5}; inserting that in
the high-root span count requires merely f>=5+2/5-2/3=71/15, passed
by this example. Bare output-window CRT at g has terms M/g^{1/3}=n^{8/5}
and MH/g=n^{22/15}, also too large. Each original coordinate plane
by itself gives no gain; no two normalized residual strides were made
equal or short to cheat the comparison. This is an explicit comparison
with those direct tests, not proof that every other published or
repository route fails on these coefficients, nor an example with
many actual hits. For a generic coefficient triple finding any
qualifying primitive normal/pitch, or a method effective in its absence,
remains open.
