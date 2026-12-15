# Spectral amplification of a failing top-prime gap contraction

2026-12-15 UTC. **A genuine positive multi-prime source
conditional on failure of the top-prime norm; not yet its
arithmetic exclusion.** The amplification retains the
same literal integer h, except when shared genuine marks
are moved into it in a specified common operation.

Use the [top-prime contraction setup](polylog-friable-energy-top-prime-log-contraction.md),
with \(L=\log X\), a true extremizing envelope
\(E_{\rm env}(U)=E(T)(U/T)^\beta\), and a full dyadic band of
\(M=Y^{1+o(1)}\) actual primes \(Y=L^{b+o(1)}\),
\(b_0\le b\le3/2\). Such bands can be taken downward
from the actual cutoff; allowing a constant-factor
overlap at the bottom changes no exponent. Keep the
cutoff frozen. Use positive differences, the negative
side being its reflected copy, and a uniform integer
bound \(K=O(L/\log L)\) for the number of bank primes
in any \(d\le T\). Let \(r_U(d)\) be the genuine ordered
smooth-root difference count.

## 1. Exact spectral structure of the true removal operator

Write \(d=c\prod_{p\in D}p\), where \(D\) contains precisely
the bank primes of exponent **one**, and \(c\) contains
the entire prime powers of exponent at least two and all
prime factors outside the bank. Fix \(c\) and
\(k=|D|\). The remaining bank pool has \(M_c\ge M-K\)
primes. On this component write \(f(D)=r_U(d)\),
with zeros outside the actual height. Define the positive
down operator
\[
 (A_s f)(B)=\sum_{\substack{D\supset B\\|D|=k}}f(D),
 \qquad |B|=k-s,\qquad J_s(U)=\sum_{c,k}\|A_s f\|_2^2 .
\]
Its rows are exactly sums over \(s\) distinct genuine
prime marks \(q\), on the **same** positive physical
\(h=c\prod_{p\in B}p\), with \(d=qh\) and \((q,h)=1\).
For fixed \(s\) the core and \(k\) are recovered from
\(h\); the squared norm does not mix different rough
cores.

On Johnson degree \(j\), the eigenvalue of \(A_s^*A_s\)
is
\[
 \lambda_{j,s}=\binom{k-j}{s}\binom{M_c-k-j+s}{s}.
\]
For clarity, if \(\varphi\) is harmonic on \(j\)-sets
(the sum of its extensions of every \((j-1)\)-set is zero),
lift it at level \(k\) by summing over the \(j\)-subsets.
One down step on its lift from level \(m+1\) to \(m\)
has coefficient \(M_c-m-j\): the terms from a newly
inserted coordinate give \(-j\) times the old lift
by harmonicity. Iteration and division by \(s!\) gives
the second binomial. The up-step coefficient is the
number of intermediate sets containing a fixed
\(j\)-subset, giving the first. These spaces span by
inductively splitting each level into the image of the
up map and the kernel of its adjoint; different degrees
are orthogonal by their different one-step eigenvalues.
Thus each \(\lambda_{j,s}\) is an exact arithmetic
incidence eigenvalue, despite the height cropping of \(f\).

Suppose a strict global bound fails at this extremizing
height. By the true one-prime decomposition and the
already paid terms, at some \(V=T/Y\)
\[
                  J_1(V)\ge 2 M u\,E_{\rm env}(V),
 \qquad u\ge L^{4-b(3-\beta)-o(1)}\ge L^{5/8-o(1)}
\]
with the last exponent understood with arbitrarily small
fixed slack as \(\beta\uparrow3/4\).
This is the unweighted removal operator; a lower bound
from the clean unit subset is also one for this
larger positive operator. Since
\(\lambda_{j,1}\le M(k-j)\) and \(J_0(V)\le E_{\rm env}(V)\),
the spectral mass where \(t=k-j\ge u\) is at least
\((u/K)E_{\rm env}(V)\). If \(2u>K\) the failure is
already impossible.

Choose an integer \(u'=uL^{-\epsilon_1+o(1)}\), where
\(\epsilon_1>0\) is a small fixed loss, and an integer
\(S\le u'/2\), say \(S=\lfloor u'/2\rfloor\).
For \(0\le s\le S\) normalize by
\[
       W_s(U)=E_{\rm env}(U)
                  (u')_s(M-3K)^s/(s!)^2 ,
\]
where \((u')_s\) is the falling factorial.
On each high mode \(t\ge u'\), the normalized
eigenvalue is nondecreasing in \(s\): each falling
factor \(t-r\) is at least \(u'-r\), and each factor of
the second binomial after multiplying by \(s!\) is
at least \(M-3K\). Low modes contribute at most
\(\exp(O(SK/M)) E_{\rm env}(U)\) after the same
eigenvalue normalization. At \(V\) the genuinely high
mass implies
\[
      J_S(V)/W_S(V)\ge (u/K)(u/u')^S,
\]
which dominates the low-mode error.
Take \(U_*\) maximizing the normalized \(S\)-order,
with maximal value \(\mathcal K\).
It is a genuinely polynomial height: the general
operator bound from \(\lambda_{j,S}\) and
\(E(U)\le U T^{o(1)}\), together with the power-sized
extremal coefficient \(E(T)/T^\beta\), otherwise
would give \(J_S(U)/W_S(U)\ll1\).
The common \(s\)- and height-normalization proves
\[
     J_s(U)\le (1+o(1))\mathcal K W_s(U)
          \quad(0\le s\le S,\ U\le T).                          \tag{1}
\]
Here and below \(S\), bank degrees and all selected
products are subpower relative to the original height.
This exact falling-factorial normalization is needed
if \(S\) is a fixed fraction of \(u'\); a small-order
Taylor approximation alone would not do.

## 2. Refine the positive source to nearly full-order unit marks

In one selected \(S\)-prime label \(q\), suppose
\(j\) or more marks divide both endpoints of its
actual short pair. Choose their genuine product
\(e\mid q\), with \(j\) primes. Dividing those roots
by \(e\) retains the same physical \(h\) and removes
those \(j\) additions. Thus the contaminated row is
coefficientwise bounded by
\(\sum_e (A_{S-j}r_{U_*/e})(h)\).
By Minkowski and (1), its normalized \(L^2\) norm
relative to \(\sqrt{J_S(U_*)}\) is at most
\[
 \left[\frac{C S}{j}
          \sqrt{\frac{M Y^{-\beta}}{u'-S}}\right]^j.            \tag{2}
\]
The beta factor comes from the actual reduced
heights, not a statement about uniform residue
distribution. The quantity under the square root
is \(L^{-1/4+o(1)}\) at the upper critical band, or
smaller in the lower bands, using the actual bound
\(u\ge Y^\beta L^{4-o(1)}/M^3\).
Choose \(j=\lceil S L^{-a}\rceil\) with a small fixed
\(a<1/8\) and margin for the earlier losses. This
pays every pair with \(j\) or more contaminants by a
genuine small norm. It also handles cases where a
triangle for **one** contaminant would no longer pay.

If the two additions share at least \(j\) marks,
choose \(e\) consisting of \(j\) shared marks and
move it into \(h\) simultaneously on both sides.
This keeps both actual differences unchanged and
moves to order \(S-j\). For a fixed new \(h\)
the preimage multiplicity is at most
\(\binom Kj\). By (1) this part costs relative mass
at most \([C K S^2/(jM(u'-S))]^j=o(1)\).
After those sectors are deleted, divide out the
fewer than \(j\) own contaminant primes on each side,
and move the fewer than \(j\) remaining shared
additions into the common \(h\). The two resulting
genuine mark sets are disjoint and have
\((1-o(1))S\) primes each, and both endpoints of
each pair are units at **their own** additions.
The lift-back menu for the deleted and transferred
marks costs \(\exp(o(S\log L))\), since it names at
most \(O(j)\) actual bank primes. The same word
has not been replaced by an arbitrary modular
residue. Foreign marks are not automatically
units from these two operations.

One can also require almost all singleton bank primes
of the common \(h\) to be units at all four endpoints.
Discard the low \(k<u'\) components, which have
negligible normalized mass by the same spectrum
bound. Dyadize the surviving original \(k\asymp K_0\).
If a root pair shares at least
\(j_0=\lceil K_0 L^{-a_0}\rceil\) of the singleton
primes of \(h\), choose \(e\mid h\) from those
actual shared factors. Divide those two endpoints
by \(e\), replacing \(h\) by \(h/e\) **in the one
operator row**, without changing its selected
additions. Cauchy over the at most
\(\binom{2K_0}{j_0}\) choices per original row and
(1) across the actual heights \(U_*/e\) pay relative
squared norm at most
\[
    \left[\frac{C K_0 M Y^{-\beta}}{j_0^2}\right]^{j_0}
          =o(1)
\]
for \(a_0>0\) sufficiently small. The other side is
paid in the same way. In the retained pairs, because
a prime of \(h\) divides the entire genuine gap,
it divides either both or neither of that pair.
The previously transferred additions are also units
when they were retained on both sides.

## 3. A literal residue subcase and the remaining gap

After the refinements, suppose the two pairs lie in
the same residue class modulo their common \(h\).
Dyadize \(0<H\le h<2H\). Choose the first true root
in \(U_*^{1/3+o(1)}\) ways; its partner lies in a
real interval of length at most \(H T^{o(1)}\)
because the selected product label is subpower,
and the mark label reconstructs the actual \(h\).
The first root of the second pair is then in a
genuine progression of \(O(1+U_*/H)\) indices
in a prescribed residue, and its mark determines
its partner. The true AP counts multiply to
\(U_*^{2/3+o(1)}\), including short \(h\). More
generally an early menu of \(J\) residue classes
modulo an actual \(m\mid h\), \(m\ge h/U_*^\nu\),
costs \(J U_*^{2/3+\nu/3+o(1)}\). This does
not pay pairs in unrestricted different residue
classes.

Thus the failing norm would supply real pairs on
two distinct high-order prime substitutions of the
same gap, with strong genuine unit conditions and
different physical classes. This amplifies the
one-mark barrier but gives no bound from above on
the amplified covariance. Even at
\(S\) with exponent arbitrarily close to \(5/8\), where the marks have size about
\(\exp(L^{5/8-o(1)}\log L)\), a one-point short-AP
upper is not an upper for the required true
energy-weighted same-gap square. The amplified
supply should not be confused with a completed
character or a modular alias.

## 4. Whole-label primitive characters give an exact local test

For any two of the retained labels \(m,n\) with independent
prime supports, use a genuine unit stock
\[
 F_{\chi,m}(\theta)=
        \sum_{\substack{x\in\mathcal S(U_*;y)\\(x,m)=1}}
                           \chi(x)e(x\theta),\qquad \chi\bmod m
\]
and the analogous \(F_{\psi,n}\). A fixed pair may have
a genuinely divided shorter height; use that actual
height in its own stock. The positive full-circle
integral
\[
   \int_0^1 |F_{\chi,m}(n\theta)|^2
            |F_{\psi,n}(m\theta)|^2\,d\theta
\]
reads exactly the same unit \(h\)-covariance for **every**
choice of its two characters: an integer equality
\(n(a-b)=m(c-d)\) implies \(m\mid a-b\), \(n\mid c-d\),
and the two character quotients are exactly 1.
No claim that every pointwise real integrand is equal to
the unweighted one is needed.

There are safe primitive characters even at a full
high-order label, without a density-one theorem over
unrelated conductors. Suppose the label uses
\(s=L^{c+o(1)}\) distinct top primes with fixed \(c<1\),
and \(m\asymp Y^{s+o(s)}\) in logarithmic scale.
Choose a positive \(\sigma>1/6\), close to \(1/6\),
and \(r\asymp s\) with \(y^r<m\).
On multiplication of the \(r\) literal prime variables,
orthogonality over **all** characters modulo \(m\)
then only sees exact integer product equality:
\[
 \mathbb E_{\chi\bmod m}
 \left|\sum_{\ell\le y,\ \ell\nmid m}\chi(\ell)\ell^{-\sigma-it}
      \right|^{2r}
      \le r!\left(\sum_{\ell\le y}\ell^{-2\sigma}\right)^r .
\]
Here all terms on the right are over actual primes.
At threshold \(L^{1-\epsilon}\) the exceptional
fraction is at most
\[
        L^{(c-1/2-3\sigma+2\epsilon+o(1))r}.
\]
It is exponentially small in \(s\log L\) for fixed
\(c<1\) and small enough \(\epsilon>0\).
This bound is uniform in real \(t\). A
polylogarithmic grid covers any prescribed
\(|t|\le L^A\), and the derivative bound on the
first prime sum extends the result to the entire
box. The higher Euler powers are absolutely
\(o(L)\) for \(\sigma>1/6\). The primitive characters
at these actual squarefree moduli form a \(1-o(1)\)
proportion of all characters, so choose a primitive
one having the resulting genuine
\(\exp(o(L))\) Euler product throughout the box.
The same product argument using a shortened \(r\)
controls fixed extra powers of the chosen character
if a further contour shift requires them.
No assumption about distributions of prime
generators or zeros at the full conductor is used.

After smooth dyadic weighting, Mellin inversion as
in the [real-local weighting lemma](polylog-friable-energy-local-smooth-high-digits.md)
makes each twisted late sum at most
\(U_*^{\sigma+o(1)}\) when its normalized physical
real coefficient is polylogarithmic. In particular
the signed but positive test just exhibited can
be below \(U_*^{3/4}\) on that narrow real band,
with the full physical unit \(h\) mass still equal
to its whole-circle integral. This is a compatible
local kernel on the actual amplified labels,
not a global upper bound: the exact integral
can carry all its mass at larger real angles.

For contrast, a genuinely global use of the same
unit characters is to average the exact integrals
over all characters on any chosen divisor
\(q\mid m\), \(q'\mid n\), then apply \(L^4\)
Cauchy--Schwarz. The resulting local condition
on a literal untwisted additive-energy word is
\(ab\equiv cd\bmod q\) and \(a+b=c+d\), equivalently
\(q\mid(a-c)(a-d)\), with unit roots. Each squarefree
prime can choose either actual gap. This is a
two-edge weighted gate, and not the one-point
progression count controlled by the analytic
short-AP receivers. Averaging arbitrary residue
phase functions of a *single root* imposes just
the same unordered-pair matching at each prime,
not a third constraint. Neither that average nor
the choice of a safe primitive character currently
resolves the full-circle estimate.

## Exact finite replay

The [branch Actions job](https://github.com/Su-long-ai/math/actions/runs/49653736890/job/152933271754) checked 5,910 Johnson eigenvalue comparisons, 4,325 exact two-edge local gates and a genuine original-cutoff, different-class smooth witness with two disjoint own-unit prime-product labels. The finite run checks the incidence and integer identities, not the asymptotic amplitude claim or a main proof.
