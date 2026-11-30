# Uniform rational shape menus on the cyclic degree-nine twists

For the rational cyclic \(B=\ell=0\) degree-nine branch, each
fixed exact nonzero integer score \(|L|\ll M^3\) admits at most
\(O_\eta(M^\eta)\) genuine rational chart shapes. This strengthens
separate Faltings finiteness at each score to a uniform subpower
menu. It does **not** bound the true partners on one selected
native elliptic chart: the shape curve below has genus two, whereas
the native true source normalization on a chart has genus one.
Nor is this a fixed menu of score cubeclasses across varying \(L\).

Use the [exact cyclic double-root normal
form](even-degree-nine-noncube-quotient-and-cyclic-shapes.md).
Its rational shape \(a\) and genuine rational \(A\ne0\) satisfy
\[
       L A^3=J(a)=\frac{a(2-a)}{4(a^2+4a+6)} .
 \tag{1}
\]
Conversely the displayed normal-form coefficients, when eligible,
are determined by \((a,A)\) and fixed \(L\). We only need the
forward implication and bounded ambiguity. Denote the smooth
projective normalization of (1) by \(C_L\). It is a cyclic degree
three cover of the \(a\)-line over a field containing \(\zeta_3\).
The simple zeros at \(a=0,2\) and two distinct simple poles at
\(a^2+4a+6=0\) give four branch points of index three. Infinity is
unramified, since the degrees of numerator and denominator agree.
Riemann–Hurwitz gives \(g(C_L)=2\), and \(a=0,A=0\) lifts to
a rational point \(O_L\). The point can be used as Abel–Jacobi
basepoint even though it is outside the genuine chart's open
parameter set.

## 1. The moving twists have a fixed split isogeny kernel

Set \(J_L=\operatorname{Jac}(C_L)\) and
\(\tau:(a,A)\mapsto(a,\zeta_3 A)\), also using \(\tau\) for
the induced endomorphism of the Jacobian. Because the cover
quotient has genus zero, the trace identity on divisor classes
is
\[
          1+\tau+\tau^2=0.
\]
For instance the left side is pullback after pushforward to the
\(a\)-line Jacobian, which is zero. Thus
\(\phi=1-\tau\) is an isogeny and \(\phi^2=-3\tau\).
Its degree is nine, since \(\deg[3]=3^4\) on this
two-dimensional Jacobian; its geometric kernel is killed by
three.

Take once a fixed number field \(F\) containing \(\zeta_3\)
and the splitting field of \(J_1[\phi]\). The isomorphism
over \(F(\sqrt[3]{L})\) from the \(L\)-twist to the base
curve multiplies \(A\) by a cube root of \(L\), so its
Galois cocycle is in \(\langle\tau\rangle\). This acts
trivially on every point of \(\ker(1-\tau)\).
Consequently \(J_L[\phi]\) is split over the **same** \(F\)
for all actual \(L\). No uniformity about the full
\(3\)-division field or about the kernel of a native affine
elliptic chart is asserted.

## 2. Rank bound from the good-prime support of Kummer classes

Fix a finite set of places of \(F\) containing primes above
3, primes of bad reduction of \(J_1\), and the archimedean
places. Add the prime places over \(L\).
At every other finite place the cubic twisting extension
is unramified (a unit radical outside residue characteristic
three), so \(J_L\) has good reduction there by the
Néron–Ogg–Shafarevich criterion, or unramified descent of
the good model. The degree-nine \(\phi\) extends as a finite
étale isogeny on the good abelian
scheme. Properness extends a local rational point to the
integral model; its \(\phi\)-preimages are therefore
unramified. Thus the Kummer image
\[
 J_L(F)/\phi J_L(F)\hookrightarrow
 H^1(F,J_L[\phi])\simeq (F^\times/F^{\times3})^2
\]
has valuations divisible by three outside the indicated
places. The identification uses the fixed \(\mu_3\)
and the split order-nine kernel.

For a fixed number field the number of such unramified
Kummer classes is \(3^{O_F(1+|S|)}\): its localized units
contribute \(O_F(1+|S|)\) to the dimension and its fixed
class-group 3-torsion contributes a constant. Here
\(|S|=O_F(1+\omega(|L|))\). Since \(\phi^2=-3\tau\),
the index of \(3J_L(F)\) is at most the square of the
index of \(\phi J_L(F)\); hence
\[
     \operatorname{rank} J_L(F)\ll_F 1+\omega(|L|).
 \tag{2}
\]
This is a bound on genuine twist ranks from fixed
Kummer support, not an assumption of uniformly bounded
Mordell–Weil ranks.

## 3. Uniform Mordell–Lang gives the menu

Embed \(C_L\) by \(P\mapsto[P-O_L]\) in \(J_L\).
The [Uniform Mordell–Lang theorem of Gao–Ge–Kühne](https://arxiv.org/abs/2105.15085)
in this principally polarized genus-two setting bounds
the intersection with a subgroup of rank \(r\) by
\(C^{1+r}\) for a constant independent of \(L\).
Indeed the Abel–Jacobi curve has fixed polarization
degree and contains no translate of a positive-dimensional
abelian subvariety. Apply it to \(J_L(F)\), which certainly
contains the image of \(C_L(\mathbb Q)\).
Use (2) and
\(\omega(|L|)=o(\log M)\) uniformly for \(|L|\ll M^3\).
This gives \(O_\eta(M^\eta)\) rational shapes per exact
score, without requiring an observed coordinate height.
No claim of effective enumeration is made.

The same rank calculation applies to any fixed prime
cyclic cover of the rational line of genus at least two
under twists by its cyclic deck action: the operator
\(1-\tau\) has a kernel killed by the cover degree, and
is fixed pointwise by the twisting cocycle. In that
generality one may use
\(\prod_{j=1}^{\ell-1}(1-\tau^j)=[\ell]\) and the
cyclotomic units relating each factor to \(1-\tau\).
The conclusion remains a **fixed-score shape selector**.
Obtaining a strong bound on points on the native varying
elliptic charts, or a global support constraint across
scores, is separate.
