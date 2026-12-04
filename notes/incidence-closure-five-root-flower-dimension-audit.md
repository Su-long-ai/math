# Diffuse secants after a five-root prefix: a dimension audit and the separated-prime inverse-sieve obstruction

**Branch:** `research/incidence-closure-no-prime-menu`  
**Status:** proved structural no-go; identifies the missing higher-order incidence input. The unrestricted scalar eighth remains **OPEN**.

This note continues the incidence-closure program after the two-row saturation result. The prime-vector branch has now reduced the genuine name vector to the exact secant with only (M^{o(1)}) ambiguity, and the (n) heaviest exact secants on each true level are already globally fifth-scale. We therefore work only on the diffuse exact-secant tail.

A natural attempt is to retain the crossed five-root prefix before projecting the two-row record. That prefix really does support polynomially many different old native primes and disjoint petals. The question is whether the shared prefix itself lowers the dimension enough for the existing moving-line/conic or rational-graph incidence theorems.

It does not.

## 1. The unchanged crossed flower

Freeze the actual five-root prefix
[
 Z=(a,b,x;c,d)
]
and (f(z)=z^3+kappa z). A leaf consists of true roots ((y,u,v)) satisfying
[
 f(y)+f(u)-f(v)=F_Z,                                      	ag{1}
]
where (F_Z) is the exact integer fixed by the prefix. Its original level is
[
 t=f(a)-f(b)-f(x)+f(y)
  =f(c)-f(d)-f(u)+f(v).
]
No level or mark is changed.

Use the two genuine matching-product coordinates already present on this same physical flower:
[
 q_1=(x-y)(u-v),qquad
 q_2=(x-u)(y-v).                                           	ag{2}
]
These are exact integer coordinates; no modular replacement is made.

## 2. The matching-product map is generically two-dimensional on every flower

Put
[
 H(y,u,v)=f(y)+f(u)-f(v).
]
Consider the Jacobian
[
 J=det {partial(H,q_1,q_2)overpartial(y,u,v)}.          	ag{3}
]
It has total degree four. We claim that for **every** fixed triple
[
 (x,kappa,F)inmathbb C^3,
]
the restriction of (J) to the cubic surface (H=F) is not identically zero.

Divide (J), as a polynomial in (v), by the monic cubic (H-F). The remainder has degree at most two in (v). Its (v^2)-coefficient is
[
 2kappa+3x(x-u-y).                                       	ag{4}
]
If ((x,kappa)
e(0,0)), (4) is not the zero polynomial in ((u,y)), except that when (x=0) it reduces to the nonzero constant (2kappa). Hence the remainder is nonzero.

In the only remaining case (x=kappa=0), the (v)-coefficient of the remainder is
[
 3F-6u^3-6y^3,                                            	ag{5}
]
again a nonzero polynomial for every fixed (F). Therefore (J
otequiv0) on (H=F) in all cases.

Consequently
[
 (H,q_1,q_2):mathbb A^3longrightarrowmathbb A^3
]
is dominant and generically finite, and on each fixed flower (H=F) the map
[
 (y,u,v)longmapsto(q_1,q_2)                              	ag{6}
]
is dominant and generically finite onto the plane. A crude uniform generic degree bound follows directly from Bézout from the degrees (3,2,2).

This is stronger than exhibiting one nondegenerate example: there is no exceptional exact flower on which the two matching products are forced onto one algebraic curve merely by the shared five-root prefix.

## 3. The internal moment secant is only one more rational observable

The same leaf is the original eight-root record consisting of the two true rows
[
 R_1=(a,y;b,x),qquad R_2=(c,v;d,u).
]
Write
[
 d_1=a+y-b-x,quad Q_1=a^2+y^2-b^2-x^2,
]
[
 d_2=c+v-d-u,quad Q_2=c^2+v^2-d^2-u^2.
]
On the live secant chart the exact projective moment secant is
[
 s={Q_1d_2-Q_2d_1over d_1d_2(d_1-d_2)}.                  	ag{7}
]
After clearing denominators, fixing one exact value of (s) gives a bounded-degree equation in ((y,u,v)), of degree at most three, in addition to (1).

Thus a supplied exact secant cuts one flower to a curve. But the diffuse source supplies a **different** secant value with the record. Equation (7) therefore gives no common curve until one proves reuse of the same value, or another prefix-determined relation, on many leaves.

Since (6) is already two-dimensional, rewriting (7) in the ((q_1,q_2)) coordinates does not change this conclusion: it is an algebraic/rational observable on a two-dimensional state, not an automatically supplied line, conic, or rational graph.

## 4. Why the one-coordinate inverse sieve loses exactly the needed power

There is a second tempting route which stays on one fixed true level (t). For one synchronized projection (lambda), an edge (E,F) with its actual prime (q) satisfies
[
 {Q_E+lambda d_E^2over d_E}
 equiv
 {Q_F+lambda d_F^2over d_F}pmod q.                    	ag{8}
]
So each mark is a collision in one projective coordinate.

Suppose one samples (b) anchors and tries to imitate the successful two-coordinate moment-plane inverse sieve. In one coordinate, a characteristic-zero polynomial which vanishes at (b) arbitrary exact anchor values has degree at least (b). Equivalently, in homogeneous coordinates ((X,Y)=(Q+lambda d^2,d)), the universal transfer polynomial contains
[
 prod_{i=1}^b (Y_iX-X_iY),                               	ag{9}
]
up to multiplication.

A target of graph density (eta) sees only (asymp beta) sampled incident anchors, hence only that many distinct bank-prime divisors of (9) after the usual repeated-prime cleaning. The logarithmic height of (9) is (O(blog M)), while the available prime product has logarithm only
[
 O(betalog Q).
]
For the fixed-power sparse densities relevant to the residual, (eta=n^{-c}), this cannot exceed the characteristic-zero height by choosing (b): both quantities are linear in (b), and the useful factor (eta) remains.

This is precisely different from the already successful shared-basepoint branch. There both moment coordinates agree modulo the **same** prime. A degree (D) bivariate polynomial has (asymp D^2) coefficients, so (basymp D^2) anchors can be interpolated while the target sees (asymp beta) distinct prime divisors; taking (basympeta^{-2}) balances (Dasympeta^{-1}) and yields a fixed-power contradiction.

The secant supplier deliberately sits outside that branch: different projections use different prime names. Hence the two-dimensional interpolation gain cannot be imported by multiplying independent coordinate collisions.

## 5. Finite-field incidence sees only a bounded set of parallel directions

At one prime and one fixed (lambda), equation (8) is a partition into the fibres
[
 Q+lambda d^2-cdequiv0pmod q.                          	ag{10}
]
In ((d,ho)) these are parallel affine lines
[
 ho+lambda d=c.
]
For a fixed global list (lambda_1,dots,lambda_J), each finite field therefore sees only (J=O(1)) directions. The positive Cauchy supplier is built from those partitions.

Consequently a prime-field Szemerédi--Trotter bound cannot create a saving merely by reinterpreting the synchronized projector as an incidence problem: within one label it is a parallel-line partition, and across labels the incidences live at different primes. The separated-bank incidence theorem becomes powerful only after an additional **profile/carrier witness** is already supplied on a substantial part of one cell.

## 6. The exact missing interface

The combination of §§2--5 leaves one viable incidence mechanism.

One must produce, before collapsing the physical records, a relation involving at least two independent observables at the **same measuring prime**, or a characteristic-zero carrier reused by polynomially many physical records. Examples of sufficient outputs are:

1. a wedge (E-F-G) on which one actual prime measures two independent moment coordinates of the central record;
2. a triangle/cycle determinant whose vanishing puts many unchanged records on one bounded-degree exact carrier;
3. a fixed crossed prefix plus a pivot-predicted line/conic/rational graph in ((q_1,q_2)) hit by a fixed-power fraction of the original recipient mass.

The first output restores the two-dimensional inverse-sieve interpolation gain. The second and third feed directly into the existing cross-prime rich-carrier or crossed-flower incidence theorems.

What is **not** sufficient is:
- one new prime for each new projection;
- one pair-dependent exact secant curve;
- the common five-root prefix by itself;
- or a finite-field line whose direction is one of the fixed projector labels.

## 7. Successor

The next discriminating calculation should be made on a genuine multi-record object already present in the repository, not on another two-row recoding.

The best current candidates are the hollow (K_4)/four induced hexagons and the (4	imes3) incidence-root grid. Both retain several original records before projection and therefore have a chance to force two independent constraints at one measuring prime or one shared characteristic-zero determinant.

The acceptance test for the next lemma is simple:

> after freezing the lawful physical prefix, does one remaining actual prime annihilate **two algebraically independent functions** of the same unread physical record?

If yes, the moment-plane sampled-neighbour argument can be generalized with the correct two-dimensional interpolation exponent. If no, the object is still only a collection of one-dimensional projector collisions and cannot close the diffuse exact-secant tail by incidence alone.

**Main scalar eighth estimate remains OPEN.**
