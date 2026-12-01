# A05 — star-or-matching dichotomy inside the canonical same-prime level

**Status.** This is a rigorous structural refinement of the maximal ((p,t)) cell.  It preserves the physical root reuse that is lost when one extracts only an endpoint-disjoint matching.

Let
[
mathcal E=mathcal R_{p_0,t_0},
qquad
|mathcal E|=m=n^{	heta+o(1)},
qquad
1+delta/2le	hetale2,
]
be the canonical same-first-prime, same-exact-level cell from
`a05-canonical-same-prime-bad-level.md`.

For a physical root (x), let
[
d(x)=#{rinmathcal E:xin V(r)}.
]
Then
[
sum_xd(x)=4m. 	ag{1}
]

## 1. Two elementary local bounds

### Root degree

For any fixed root in a fixed record slot, fixing one additional free root leaves a binary cubic sum/difference equation for the last two slots.  Therefore
[
oxed{d(x)ll M^eta n} 	ag{2}
]
after summing the constant number of slot choices.

### Two-root codegree

Fix two physical roots and their two record slots.  The remaining two roots satisfy one prescribed binary cubic sum/difference equation.  On the four-distinct branch the zero opposite-difference case is absent, and the same-sign exceptional value is covered by the usual tail factorization.  Hence
[
oxed{
d(x,y):=#{rinmathcal E:x,yin V(r)}
ll M^eta.
} 	ag{3}
]
Again the constant slot choices are harmless.

A07's rooted factorization gives, for a fixed center root (x),
[
d_{t_0,h}(x),quad d_{t_0,A}(x),quad d_{t_0,B}(x)
ll M^eta. 	ag{4}
]
The fixed-resultant theorem and A01 fixed-((t,Omega)) theorem similarly give
[
d_{t_0,R}(x),quad d_{t_0,Omega}(x)ll M^eta 	ag{5}
]
on the retained nondegenerate first-prime sector.

## 2. Threshold dichotomy

Fix (0<sigma<1) and set
[
D=n^{1-sigma}. 	ag{6}
]
Let
[
H={x:d(x)>D}.
]

### Case I — high-degree roots carry at least half the records

Suppose at least (m/2) records touch (H).  Since every (xin H) has
(d(x)ll M^eta n),
[
oxed{
|H|gg M^{-eta}rac{m}{n}
     =n^{	heta-1-o(1)}.
} 	ag{7}
]

Every (xin H) has (d(x)>D).  Choose one record role in which (x) occurs at least (D/4) times.  Inside this rooted star, declare two petals conflicting if

* they share any physical root other than (x); or
* they have the same value of one of
  [
  h, A, B, R, Omega.
  ]

For one chosen petal, each of its three outside roots rules out only (M^{o(1)}) other petals by (3).  Each of the five labels rules out only (M^{o(1)}) petals by (4)--(5).  Greedy selection therefore gives a family
[
mathcal S_xsubsetmathcal E
]
with
[
oxed{
|mathcal S_x|gg M^{-eta}D
=n^{1-sigma-o(1)}.
} 	ag{8}
]

All records in (mathcal S_x):

* contain the same physical center (x) in one fixed role;
* have pairwise disjoint endpoint triples outside (x);
* have pairwise distinct
  [
  h, A, B, R, Omega;
  ]
* have the same actual first prime (p_0) and exact scalar level (t_0).

Thus Case I produces at least
[
n^{	heta-1-o(1)}
]
candidate rich centers, each supporting a polynomially large **rainbow sunflower** of size
[
n^{1-sigma-o(1)}.
]

This is substantially stronger than a generic high-degree star: its petals do not reuse any outside physical root and are simultaneously dispersed in the rooted arithmetic coordinates.

### Case II — high-degree roots carry less than half the records

Delete every record touching (H).  At least (m/2) records remain, and every physical root has degree at most (D).

A greedy physical matching now loses at most (4D) records per chosen edge, so
[
oxed{

u(mathcal E)
ggrac{m}{D}
=
n^{	heta-1+sigma-o(1)}.
} 	ag{9}
]

Thus failure of the rich-star branch automatically amplifies the endpoint-disjoint matching by the factor (n^sigma) beyond the baseline (m/n).

## 3. A useful balanced choice

Let
[
gamma=	heta-1gedelta/2.
]
Taking, for example,
[
sigma=gamma/2 	ag{10}
]
gives the clean alternative:

* **sunflower branch:** at least
  [
  n^{gamma-o(1)}
  ]
  physical centers, each with a rainbow sunflower of size
  [
  n^{1-gamma/2-o(1)};
  ]
* **matching branch:** an endpoint-disjoint matching of size
  [
  n^{3gamma/2-o(1)}.
  ]

For small excess (gamma), the first branch contains nearly linear petals around polynomially many reused roots; the second branch gives a substantially larger matching than the unavoidable (n^gamma) baseline.

The parameter (sigma) can instead be tuned to whatever downstream signed/incidence theorem has the better threshold.

## 4. Interface with the live global frontier

A purely endpoint-disjoint matching does not by itself create a large weighted norm: disjoint monomials are spectrally mild under an (ell^2) normalization.  The arithmetic difficulty is the root reuse in the full superlinear cell.

The sunflower branch isolates that reuse in the strongest elementary form available:

> one actual first prime, one exact scalar level, one physical center,
> (n^{1-sigma-o(1)}) otherwise-disjoint petals, and near-injective
> (h,A,B,R,Omega) labels.

This is exactly the kind of shared-root object that A01's remaining signed estimate is designed to exploit.  It also avoids A08's private-row gluing obstruction, because all petals are tied to one genuine physical root rather than independently translated rows.

The next A05 task is therefore not another selector exposure estimate.  It is to pass either the rainbow sunflower or the amplified matching into the signed first-prime operator without taking absolute values.
