# Windows in the true squarefree kernels of the two products

18 December 2026 UTC. **Two positive subregions, not a bound
for the unrestricted energy.** In particular the second window
below can contain words with two physically long gaps and odd
square-residue content \(1\).

Freeze \(y\le C(\log V)^{3/2}\) and use \(H\) in a fixed
polynomial-scale range below \(V\), as in the
[cross-coprime reduction](polylog-friable-energy-cross-coprime-reduction.md).
Count actual \(y\)-smooth rows \(x-z=x'-z'=h\ne0\) with
\(1\le x,z,x',z'\le H\). Put \(P=xz=D W^2\) and
\(P'=x'z'=D'W'^2\), with \(D,D'\) squarefree and \(W,W'>0\)
integers. All four factors \(D,D',W,W'\) are truly \(y\)-smooth.
In the cross-coprime subfamily the shores are \((x,x')\) and
\((z,z')\), \(k=x-x'=z-z'\ne0\), and
\(\gcd(xx',zz')=1\).

## 1. Fixing the true row and one squarefree kernel

For any fixed \(h\ne0\) and actual squarefree \(D\), there are
at most \(H^{o(1)}\) actual pairs in the row with kernel \(D\).
This does not require primitivity or any assertion uniform
over rational points in varying fields.

Indeed, with \(c=x+z\),
\[
 c^2-4DW^2=h^2,\qquad
 \alpha=c+2W\sqrt D=(\sqrt x+\sqrt z)^2\in[1,4H].
\]
If \(D=1\), the two positive integers \(c-2W,c+2W\)
multiply to \(h^2\), so ordinary integer divisors suffice.
Otherwise take \(K=\mathbb Q(\sqrt D)\). The element \(\alpha\)
is an algebraic integer in \(\mathcal O_K\), with positive
conjugate \(h^2/\alpha\). Its principal ideal divides
\((h^2)\) since \(\alpha\overline\alpha=h^2\). For
\(p^a\Vert |h|\), there are at most two prime ideals above
\(p\), each with exponent at most \(4a\) in \((h^2)\).
This covers split, inert, and ramified primes, including 2.
The number of ideal divisors is at most
\(\prod_{p^a\Vert|h|}(4a+1)^2\le \tau(|h|)^6=H^{o(1)}\).

For one such ideal, two possible generators have quotient
a unit of norm \(1\), positive in both embeddings. If the
quotient \(u\) in the first embedding exceeds \(1\), then
\(u+u^{-1}\) is an integer at least \(3\), hence
\(u\ge(3+\sqrt5)/2\). Thus geometric spacing in \([1,4H]\)
bounds the number of generators by \(O(1+\log H)\),
uniformly in the field, without a field-dependent regulator
constant. The generator recovers \(c\) and hence \(x,z\)
using the real \(h\).

Now prescribe a translated interval of length \(U\ge1\) for the
second \(D'\) **after the first pair is known but before the
second pair is chosen**. Its center may depend on that first
pair and its true \(h,D,W\). The interval contains
\(H^{o(1)}(1+U)^{1/3}\) possible smooth kernels, by the
[ordinary progression cap](polylog-friable-energy-primitive-envelope.md#1-two-basic-controls-proved)
at height \(H^2\) with the same frozen \(y\). For each of
them the preceding row bound applies, with no sum over a
free square-part menu. Since there are \(H^{2/3+o(1)}\) first
pairs, the resulting number of words is at most
\[
                 H^{2/3+o(1)}(1+U)^{1/3}.                 \tag{1}
\]
If there is additionally a prescribed congruence class modulo
\(m\) for \(D'\), the actual index length is
\(O(1+U/m)\) and replaces \(1+U\) in this bound. An
uncontrolled menu of windows has not been paid. In
particular one window \(U\le H^{1/4-\epsilon}\) gives
a strict power saving.

For cross-coprime words \(\gcd(D,D')\mid |k|\): any prime
of both kernels must occur on the same shore in the two
products, hence divides its true difference \(k\). This
includes \(2\). Thus if \(D=D'\) then \(D\le H\), and only
when \(P,P'\asymp H^2\) does this itself force \(W,W'\gg H^{1/2}\).
The useful window concerns different kernels too, and is
not a claim that the general word has one shared kernel.

## 2. A fixed affine window past the \(1/4\) scale

Now take all four physical roots in \([H/2,H]\) and fix
one number \(\lambda>0\) in advance, independent of the
word. Consider
\[
                       |D'-\lambda D|\le U .               \tag{2}
\]
For an actual square-part dyad \(W\asymp R\), put
\(Z=H^2/R^2\). Then \(D\asymp Z\). Work on polynomial
height ranges with \(Z^\eta\le U\le Z^{1-\kappa}\), with
fixed \(\eta,\kappa>0\), so \(U=o(Z)\).
Equation (2) implies \(D'\asymp Z\) and, from
\(P'\asymp H^2\), \(W'\asymp R\); the constants may depend on
\(\lambda\). This inference is not made for a window as big
as the kernels or for a ratio tending to zero or infinity.

Use the actual smooth \(D,D'\) dyads of height \(\asymp Z\)
and real cells of length comparable to \(U\), with integer
modulus \(1\). The relation of physical cells in (2) has
bounded degrees on both shores. The scale parameter of the
[mixed-cell theorem](polylog-friable-energy-mixed-cell-ap.md#1-ordinary-mixed-cells-on-both-shores-up-to-linear-resolution)
is \(\asymp Z/U\), so its fixed range margins hold. Its
paired bound gives at most
\[
 H^{o(1)} Z^{1/3}U^{1/3}(Z/U)^{-\rho/3}                   \tag{3}
\]
actual kernel pairs for some fixed \(\rho>0\). No same-\(h\)
condition was used to bound these pairs. For each, there
are at most \(R^{2/3}H^{o(1)}\) smooth choices of \(W,W'\)
in the two height ranges by Rankin. These choices fix two
actual products \(P,P'\); the number of factorizations into
positive endpoints is at most \(\tau(P)\tau(P')=H^{o(1)}\).
Keep only those with the original real gaps and supports.
The \(R^{2/3}\) menu cancels \(R^{-2/3}\) in \(Z^{1/3}\), so
the resulting bound on each square-part dyad is
\[
                   H^{2/3+o(1)}U^{1/3}(Z/U)^{-\rho/3}.    \tag{4}
\]
A logarithmic dyad union is harmless. This method takes one
fixed affine window or a menu with its size charged; it does
not apply (3) to arbitrary first-row-dependent translations
in (1).

For example take \(W,W'\le H^{1/100}\), so
\(\log_H Z\ge1.98-o(1)\). For \(U=H^{1/4+\rho/2}\), first
take a common mixed-cell saving \(0<\rho\le1/100\) for the
resolution ratios in \([.84,.90]\); the displayed \(U\)
indeed stays in that range. The exponent in (4) is
\[
 \frac34+\frac{\rho}{6}
       -\frac{\rho}{3}\bigl(1.98-\tfrac14-\tfrac{\rho}{2}\bigr)
       +o(1)
 \ \le\ \frac34-.40\,\rho+o(1).
\]
This gives a nonzero width margin beyond \(H^{1/4}\) in
the normalized kernel address.

## 3. A genuine long-gap word

At finite height \(H=8192\) and frozen \(y=47\), take
\[
 (x,x',z,z')=(7525,6273,5828,4576).
\]
The factorizations are \(5^2\cdot7\cdot43\),
\(3^2\cdot17\cdot41\), \(2^2\cdot31\cdot47\), and
\(2^5\cdot11\cdot13\), respectively. These are real friable
roots in one dyad, with disjoint prime supports across the
two shores. Here \(h=1697,\ k=1252,\ x+z'=12101\);
the three addresses are pairwise coprime, so the
[common odd square content](polylog-friable-energy-distributed-square-content.md)
is \(1\). The determinant magnitude \(hk=2124644\) is beyond
\(H^{1.3}\) and is not near the top edge of the dyad.
The two products are
\[
    P=438557\cdot10^2,\qquad P'=199342\cdot12^2 .
\]
For the fixed slope \(\lambda=5/11\),
\(D'-(5/11)D=-23/11\), inside the kernel window although both
physical gaps are long. This illustrates the affine geometry
with distinct bounded square parts and a fixed constant
multiple in the frozen friability cutoff. It does not assert
that those finite \(W,W'\) obey the numerical cutoff
\(H^{1/100}\) of the illustrative asymptotic corollary, or
that either window is forced in a high-energy word.
