# Full projections at polynomially sampled moduli, and a real block in the digit model

**Proved projection theorem.** The physical extrapolation argument
works far beyond powers. The parameter can be an actual prime in the
prescribed dyad. The modulus itself need not be prime or a prime
power. In particular in the [common digital model](original-adjacent-moduli-and-common-field-stencils.md)
the taps can now have **prescribed spacing** and include higher-degree
remainder tests and the most significant digits. The application still
assumes the critical near-sixth low-fold model. It does not close the
scalar eighth moment.

## 1. Statement

Write \(L=n^{o(1)}\), changing as needed. Let
\[
 Q=n^{\beta+o(1)},\quad \beta>0,\quad Y\subset[-n^C,n^C]\cap\mathbb Z,
 \quad |Y|=n^{b+o(1)},\quad |2Y|\le L|Y|.
\]
Let \(G=G_n\in\mathbb Z[T]\) be chosen **before** the parameter \(p\),
with fixed degree \(h\ge1\), and
\[
                  |[T^i]G|\le L Q^{h-i}\quad(0\le i\le h).
\]
Then for almost every prime \(p\in[Q,2Q]\), and also for almost every
integer there,
\[
          \boxed{\quad |Y\bmod |G(p)||=n^{\min(b,h\beta)+o(1)}.\quad}       \tag{1}
\]
Here and below discard the finitely many zeros. The meaning of
almost every is that for every fixed loss \(\delta>0\) the number of
exceptions is \(o(Q/\log Q)\) for primes and \(o(Q)\) for integers.
Any fixed finite family works simultaneously. The theorem includes
products of dependent moving shifts \(\prod_j(p+c_j)^{h_j}\) with
\(|c_j|\ll Q\); it does not license an arbitrary choice of polynomial
*after* seeing the prime.

All complex roots of \(G\) have magnitude \(\le L Q\) by scaling
\(T\) by \(Q\) and using the root bound. Outside \(O_h(1)\) intervals
of length \(2Q/\log^3 Q\) about real parts of those roots,
\(|G(p)|\ge (Q/\log^3 Q)^h\). We may thus work only at points with
\(|G(p)|=Q^h n^{o(1)}\). The content and leading coefficient have
magnitude \(\le L\). Every primitive irreducible factor \(g\) of
degree \(d\), counted with multiplicity, has leading coefficient of
magnitude at most \(L\), coefficients \(O(L Q^{d-i})\) in degree \(i\),
and \(|g(p)|=Q^d n^{o(1)}\) on these points.

## 2. Interpolation at the leading coefficient

Fix \(D\) large, \(R>C/\beta+3\) a fixed integer, \(K=D+R\).
Take a genuine arithmetic progression
\[
    p_s=q+ws\in[Q,2Q],\quad 1\le s\le K,\qquad
    |w|=Q n^{o(1)},\quad \gcd(w,G(q))\le n^\eta,                              \tag{2}
\]
with \(|G(p_s)|=Q^h n^{o(1)}\) on all terms. Here \(\eta>0\) is
sufficiently small depending on the fixed parameters. No primality
is needed in this section.

Suppose \(V\in\mathbb Z[T]\), \(\deg V<D\), of coefficient height
at most \(n^{C+o(1)}\), satisfies \(G(p_s)\mid V(s)\) throughout.
We claim it is divisible in \(\mathbb Z[T]\) by the product of the
primitive parts of \(g(q+wT)\), over the irreducible factors above.
The following proof treats shared primes and multiple factors.

Fix one such \(g\) with leading coefficient \(a\) and let
\(\alpha=a\theta\), with \(\theta\) a root of \(g\).
Then \(\alpha\) is an algebraic integer of degree \(d\), with monic
minimal polynomial \(a^{d-1}g(T/a)\).
In the ring of integers of \(\mathbb Q(\alpha)\) put
\(I_s=(a p_s-\alpha)\). By ideal factorization and the principal
norm formula (e.g. [MIT 18.785, lectures 3 and 6](https://math.mit.edu/classes/18.785/2025/lectures.html)),
\[
                 N I_s=|a^{d-1}g(p_s)|=Q^d n^{o(1)} .
\]
The ideal gcd \(I_s+I_t\), \(s\ne t\), divides the principal ideal
of \(aw(s-t)\). Its norm therefore divides both
\(|a^{d-1}g(p_s)|\) and \(|aw(s-t)|^d\). Since
\(\gcd(g(p_s),w)=\gcd(g(q),w)\le n^\eta\), we get
\(N(I_s+I_t)\le n^{d\eta+o(1)}\).
Prime-ideal valuations, or the lower bound by the product divided
by all pairwise gcds, now give
\[
                N\bigcap_s I_s\ \ge\
                       Q^{d K} n^{-d\eta\binom K2-o(1)}.
\]
The algebraic integer
\[
           a^{d-1}(aw)^{D-1} V\left(\frac{\alpha-aq}{aw}\right)
\]
is in every \(I_s\): reduce the cleared expression modulo \(I_s\)
and use \(g(p_s)\mid V(s)\) and \(a^{d-1}g(p_s)\in I_s\).
Each conjugate has magnitude at most \(n^{C+o(1)} Q^{D-1}\).
For \(\eta\binom K2<\beta\) its absolute norm, if nonzero, would
be smaller than the norm of the intersection. Thus it vanishes.

It follows that the primitive part of \(g(q+wT)\) divides \(V\)
over the integers, by Gauss's lemma. Its content \(c_g\) *before*
taking the primitive part satisfies
\[
     c_g\mid\gcd(g(q),a w^d),\qquad c_g\le n^{d\eta+o(1)}.
\]
The leading coefficient \(a w^d/c_g\) has magnitude at least
\(Q^d n^{-d\eta-o(1)}\), and the ratios of its lower coefficients
to that leading coefficient are \(\le L\), using (2).
Solving **downwards** from the top degree keeps the quotient
height \(\le n^{C+o(1)}\) when \(\eta<\beta/2\). At every term the
quotient is still divisible by \((G/g)(p_s)\), since the removed
factor evaluates to \(g(p_s)/c_g\). Iterate, including repetitions.
This proves the claim, also when the quotient becomes zero.

Consequently if \(V\ne0\) its *highest* nonzero coefficient is
divisible by
\[
          m=\frac{|w|^h}{\gcd(|w|^h,\prod_g c_g)},\qquad
          |w|^h/m\le n^{h\eta+o(1)}.
\]
Take representatives in \(Y\) modulo \(m\) as the \(D\) coefficients
of a polynomial \(U\) of degree \(<D\). The readings
\(U(s)\bmod |G(p_s)|\) determine those coefficients, by applying the
argument to a difference. Each evaluation belongs to a fixed fold
of \(Y\). The [largest-fibre argument](original-typical-prime-powers-by-physical-extrapolation.md#1-a-step-uniform-injection)
bounds its image size modulo any integer by \(L\) times that of
\(Y\). Hence
\[
 D\big(\log_n |Y\bmod |w|^h|-h\eta\big)
       \ \le\ \sum_{s=1}^K\log_n |Y\bmod |G(p_s)||+o(1).                      \tag{3}
\]

## 3. The step, not the centre, is the good integer

Put \(a_*=\min(b,h\beta)\). If the conclusion fails, for some
\(0<\delta<a_*\) a positive proportion of the indicated primes
(or integers) have exponent \(<a_*-\delta\) along a subsequence.
Discard the short exceptional intervals in §1. Choose \(D\) so that
\(D(a_*-\delta/3)>K(a_*-\delta)\), and then take \(\eta\)
as above with \(h\eta<\delta/6\).
By [integer power projection](original-typical-prime-powers-by-physical-extrapolation.md#2-density-one-among-the-integers)
all but \(o(Q)\) integers \(w\) with \(Q/\log Q\le |w|\le Q\)
satisfy \(\log_n|Y\bmod |w|^h|\ge a_*-\delta/6\);
first restrict to any fixed \(\epsilon Q\le |w|\le Q\), then let
\(\epsilon\downarrow0\). Include the smaller steps in the exceptional set.

Here are details that ensure an arithmetic progression of bad points
can use a good step. In the prime case use the same majorant and relative
progression theorem as in
[the physical transfer](original-typical-prime-powers-by-physical-extrapolation.md#3-transferring-to-primes-without-any-fixed-centre-prime-tuple-conjecture):
[Green–Tao, Definition 6.2 and Proposition 6.4](https://arxiv.org/pdf/math/0606088#page=25)
and [Conlon–Fox–Zhao, Definition 4.2 and Theorem 4.3](https://arxiv.org/pdf/1403.2957#page=8).
Take \(W=\prod_{\ell\le w_*,\ \ell\ {\rm prime}}\ell\) growing so
slowly that \(W\) times the number of exceptional steps is \(o(Q)\).
Take \(L_*=\lceil3Q/W\rceil\), a prime cyclic group of order
\(P_*\asymp_K L_*\) with comparison constant sufficiently large,
and a reduced class \(b_*\bmod W\) containing
\(\gg Q/(\varphi(W)\log Q)\) bad primes. On the preimages \(x\)
of these primes \(Wx+b_*\), in \([L_*^{3/5},L_*]\), take \(F(x)\)
equal to a sufficiently small fixed positive constant times
\((\varphi(W)/W)\log(Wx+b_*)\), zero elsewhere. Then \(0\le F\le\nu\)
for the cited majorant and \(\mathbb EF\gg1\). For integers just take
\(W=1,b_*=0\), \(F\) the corresponding indicator, and \(\nu=1\).

Set \(J(d)=\mathbb E_x\prod_{s=1}^K F(x+sd)\). The linear forms
condition gives the relative theorem and the extra second moment
\[
       \mathbb E_d J(d)\gg1,\qquad
       \mathbb E_d J(d)^2\le
       \mathbb E_{x,y,d}\prod_s\nu(x+sd)\nu(y+sd)=1+o(1).
\]
For the latter the coefficient vectors \((1,0,s),(0,1,s)\) are
pairwise nonproportional. For the former take the majorant complexity
large enough also for all the forms in CFZ Definition 4.2 (the
missing index and the chosen copies distinguish their supports).
Supported progressions lift to integer progressions, since two
successive differences of supported representatives differ by less
than \(P_*\) in magnitude. Hence the step \(w=W d_0\) with \(d_0\)
the signed lifted difference is determined by the cyclic step.
Exceptional steps use \(o(P_*)\) such residues and cost \(o(1)\)
by Cauchy.

Finally the number of pairs \((q,w)\), \(|q|=O(Q), |w|\le Q\),
with \(\gcd(w,G(q))>n^\eta\) is \(O(Q^2 n^{-\eta+o(1)}+Q)\)
for nonzero \(w\): fix \(q\) and sum \(O(Q/c)\) over divisors
\(n^\eta<c\le Q\) of the polynomial-size integer \(G(q)\), treating
its at most \(h\) zeros separately. Each such lifted pair determines
at most one cyclic origin and step. Since \(W=n^{o(1)}\) and
\(F\ll\log Q\), these pairs cost \(o(1)\) as well. Some progression
thus satisfies (2) with good step and all bad terms, contradicting (3).
This proves (1) without prime tuple assumptions.

## 4. Fixed multiblock charts including the real place

Use the assumptions and notation of
[the digit model, §2](original-adjacent-moduli-and-common-field-stencils.md#2-genuine-digit-profiles-not-polynomial-multiplication-without-carries):
\(S=f(X)\), \(|X|=n,\ |jS|\le Ln^2\) for each fixed \(j\),
\(M=n^{2+o(1)}\), \(k\ge2\) fixed, and
\(p\asymp_f M^{1/k}\) prime in a sufficiently high dyad.
The raw polynomial \(R_x(T)\) and score polynomial \(D_{f(x)}(T)\)
have \(k\) and \(3k\) actual balanced base-\(p\) digits, with leading
zero padding.

Take a fixed finite family of charts. Each consists of

* monic polynomials \(G_1,\ldots,G_s\in\mathbb Z[T]\) of positive
  degrees \(d_i\) with coefficients \(\le L\) in absolute value,
  pairwise coprime over \(\mathbb Q\), prescribed before \(p\);
* a top block of \(r\) most significant digits, possibly empty,
  \(0\le r\le k/2\), such that \(r+\sum_i d_i=k\).

Use remainders modulo \(G_i(T)\) reduced coefficientwise modulo \(p\)
for the finite blocks, and the highest \(r\) digits for the top block
(respectively in lengths \(k,3k\)). Distinct finite blocks are
coprime modulo \(p\) for large \(p\) since the nonzero resultants
have magnitude \(\le L\). The resulting raw chart is invertible:
if the top vanishes then the raw degree is less than \(k-r\),
and the product \(G=\prod_i G_i\) divides a word in the kernel.

For almost all \(p\), on one common set \(X'\subset X\) of size
at least \(n/L\), every full chart has the exact decomposition
\[
  \overline{D_{f(x)}}=c+
              \sum_i\Phi_i(b_i(\bar R_x\bmod G_i))+
              \Phi_\infty(b_\infty(\operatorname{top}_r\bar R_x)).           \tag{4}
\]
Omit the last term if \(r=0\). Here \(b_i\) reads the corresponding
score block from the raw block, and the sections \(\Phi_i\) lift a
score block to a vector supported on that block in the projected
coordinates. Their additive defects on the full domains take at
most \(L\) values. The simultaneous bounds (9)–(10) in the digit
model hold for every subcollection of blocks of any one chart.

To prove the full score projection bound on the digits of \(2S\),
consider elements with identical projected words. The integer
remainders have coefficients \(O(Lp)\) by fixed-degree division.
Fixing their lifts costs \(L\). In each group, physical differences
\(z\) are divisible by every \(G_i(p)\), hence by their lcm, which
has index at most \(L\) in the sense that
\(\prod_i|G_i(p)|/\operatorname{lcm}_i|G_i(p)|\le L\). This follows
from the nonzero pairwise resultants. Also
\(|z|\ll p^{3k-r}\) since the actual top digits agree.
For
\[
             Y_*=(2S-2S)\cap[-A p_0^{3k-r}, A p_0^{3k-r}],
\]
where \(p_0\) is the **fixed lower endpoint of the dyad** and
\(A\) a sufficiently large fixed constant, the
[mixed window theorem](original-exact-mixed-combs-and-true-high-digit-supply.md#1-sharp-mixed-windows)
gives \(|Y_*|=p^{k-r+o(1)}\), \(|2Y_*|\le L|Y_*|\), since
\(2-2r/k\ge1\). Its lower bound uses only two-chord differences
(the upper applies to all fixed folds). Apply (1) to \(Y_*\) and
\(G\), and drop the index-\(L\) loss. Each fibre at that lcm has size
at most \(L\) by adding image representatives into \(2Y_*\).
Thus the full projection of the word set for \(2S\) has size at least
\(p^k/L\). The translated-kernel argument and full-domain sections
of [§§2–3](original-adjacent-moduli-and-common-field-stencils.md#3-full-domain-sections-one-small-carry-all-full-stencils-at-once)
now apply verbatim: for any missing block of dimension \(d_i\), a
largest fibre on its complement gives \(p^{d_i}/L\) labels, and
\(L\) translates cover the block. The block projections are
surjective also on length \(3k\), since after prescribing the top
digits one can correct all finite remainders in degrees \(<k-r\).

For exact determination of \(b_i\), color every raw and score
remainder coefficient by its quotient on division by \(p\).
Also color the **value at \(p\)** of each score remainder by its
quotient on division by \(|G_i(p)|\). All these colors have at most
\(L\) possibilities per chart. The raw remainder now gives the actual
\(x\bmod |G_i(p)|\), hence the score residue. The last color determines
the exact value of the score remainder at \(p\); recover its integer
coefficients from bottom to top by reducing modulo \(p\), using the
fixed quotients and dividing off \(p\). For the real block, two equal
raw tops mean \(|x-x'|\ll p^{k-r}\); hence
\(|f(x)-f(x')|\ll_f p^{3k-r}\) and the integer top values of the
scores differ by \(O_f(1)\). Use the offset from a representative as
one further color. Keeping the modal joint color including the
section carries gives (4).

Finally equality on raw blocks of total finite dimension \(d\) and
top dimension \(t\in\{0,r\}\) implies a raw difference divisible by
an integer \(D=p^{d+o(1)}\) and of magnitude \(O(p^{k-t})\).
The number of nonzero ordered pairs is at most
\(L\sqrt{J\max(J,n)}\) for \(J=O(p^{k-t}/D+1)\) by the
[all-grid bound](original-critical-all-grids-and-raw-square-lifting.md).
This gives raw collision energy at most \(L(n+n^2/p^{d+t})\).
The score pair and raw energy arguments are unchanged.

**Next test.** The case \(G_i=T-a_i\) now allows any fixed distinct
integer taps with no moving spacing. More generally one can replace
a block by \(T^d-c\), which reads a geometric sum of consecutive
length-\(d\) coefficient blocks, while retaining the actual top
digits in the same chart. Can their joint incidence constraints
contradict the true score law? The projections alone do not prove it.
The [regression](../experiments/original_polynomial_precision.py)
tests denominator content, repeated and irreducible factors, and
the finite/top reconstruction on actual inputs, not density transfer.
