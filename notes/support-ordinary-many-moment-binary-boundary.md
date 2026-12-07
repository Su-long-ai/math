# An exact many-moment receiver away from the single binary boundary

**Unrestricted scalar eighth moment OPEN.** At each actual nonzero cubic lag, an exact bounded-degree hypersurface in any fixed list of ordinary moments costs \(Ln\) true private four-root rows, **unless it contains the same prescribed two-root boundary curve at that lag**. This is a characteristic-zero receiver, not a modular-to-exact supply. A family of boundary-containing surfaces can also be paid after a physical blow-up. No claim that every such surface is already paid.

Let \(f(X)=aX^3+bX^2+cX+e\) be a fixed integral cubic with \(a\ne0\). As usual the true ordered rows \(P=(x,y;u,v)\) have pairwise distinct roots from prescribed palettes of size \(O(n)\) and height \(O(M)\). Put \(t(P)=f(x)-f(y)-f(u)+f(v)\). Fix \(t_0\ne0\), and let \(F_1,\ldots,F_k\) be any fixed finite menu of integral polynomials of bounded degree and polynomial coefficient height. Their actual moment vector is
\[
  \boldsymbol{m}(P)=\bigl(F_i(x)+F_i(v)-F_i(y)-F_i(u)\bigr)_{i=1}^k.
\]
The prescribed binary boundary \(\mathcal B_{t_0}\) in this vector space is the closure of
\[
  \bigl\{\bigl(F_i(X)-F_i(Z)\bigr)_i:\ f(X)-f(Z)=t_0\bigr\}
\]
over \(\overline{\mathbb Q}\) (equivalently use scalar extension to \(\mathbb C\)). The source plane curve is absolutely irreducible: writing \(h=X-Z,\ S=X+Z\) and completing the square in \(S\), its defining equation is \(S_0^2=\text{constant}\cdot(t_0/h)+\text{polynomial in }h\); the right side has a simple pole at \(h=0\). The original polynomial is primitive in \(S_0\) with nonzero constant term at \(h=0\), so it has no extra vertical component. The image may be a point if all requested moments are degenerate.

## 1. Simultaneous exact polynomial receivers

Let \(\Omega\) be a polynomial of bounded degree, possibly with initially complex coefficients and no height bound, whose restriction to \(\mathcal B_{t_0}\) is not identically zero. Then
\[
  \#\{P:t=t_0,\ P\ \text{private},\ \Omega(\boldsymbol m(P))=0\}
                           \ll_{\epsilon,F,k,\deg\Omega}M^\epsilon n.       \tag{1}
\]
The dependence on \(F_i\) can be taken only on bounds on degrees and polynomial heights. To see the height reduction for \(\Omega\), form the exact integer evaluation matrix of its bounded list of monomials at the targeted vectors. A rational kernel basis of polynomial height follows from nonzero minors. At least one basis polynomial does not vanish identically on \(\mathcal B_{t_0}\) since their complex span contains \(\Omega\). Clear its bounded denominators. It still vanishes on every targeted vector.

Read one true head \(x\). For each actual row set
\[
  \ell=v-y,\quad k_0=v-u,\quad A_0=\ell k_0\ne0,\qquad z=v-\ell-k_0.
\]
We use the integer \(z\) only for elimination; it need not be an actual root of the original set. For any integral polynomial \(G\),
\[
 G(v)+G(v-\ell-k_0)-G(v-\ell)-G(v-k_0)\equiv0\pmod{\ell k_0}.
\]
This is divisibility by the product **with all valuations**, not just by its radical; the polynomial mixed difference vanishes identically when either formal increment is zero. Thus modulo the very same \(A_0\),
\[
 f(x)-f(z)-t_0=0,\qquad
 \Omega\bigl((F_i(x)-F_i(z))_i\bigr)=0 .
\]
The monic-up-to-the-fixed-unit leading \(X^3\) coefficient of the first polynomial (in the eliminated variable \(Z\)) makes the ordinary resultant
\[
  \mathcal R(X)=\operatorname{Res}_Z\bigl(f(X)-f(Z)-t_0,\,
                      \Omega((F_i(X)-F_i(Z))_i)\bigr)
\]
a nonzero polynomial of bounded degree: the first polynomial has only the one absolutely irreducible component proved above, and \(\Omega\) does not vanish identically there. In particular constant-in-\(Z\) cases pose no problem. Its coefficients have polynomial height. The resultant polynomial combination, evaluated at \(x,z\), shows **integer** \(A_0\mid\mathcal R(x)\), without inverting denominators at any prime.

For an \(x\) with \(\mathcal R(x)\ne0\), there are \(L=M^{o(1)}\) signed possibilities for \(A_0\), and \(L\) for \(\ell,k_0\) after that. For each \(\ell,k_0\),
\[
 t_0=f(x)+f(v)-f(v-\ell)-f(v-k_0)
\]
is a cubic in \(v\) with leading coefficient \(-a\), so at most three choices. The \(O(1)\) exceptional heads \(x\) with \(\mathcal R(x)=0\) cost \(Ln\) altogether: choose \(v\), then the exact binary sum \(f(y)+f(u)\) has \(L\) solutions outside the sole symmetric resonant value. This follows by putting \(s=y+u,\ q=yu\): the sum \(a s^3+b s^2+c s+2e-(3a s+2b)q\) differs from its value at \(s=-2b/(3a)\) by a multiple of \(3a s+2b\), hence there are divisor-many \(s\) off that value, and each \(q\) gives at most two orders. The resonant value permits only \(O(1)\) real \(v\)'s from \(f(x)+f(v)-t_0\) and has at most \(O(n)\) binary pairs, by choosing one root and a cubic mate. This proves (1). In particular any allowed menu of \(J_0\) such hypersurfaces, even depending on one completely read opposite quartet at its already shared exact lag, costs \(LJ_0 n^5\) true octets.

For the classical two moments \((h,g)\), the binary image is precisely the irreducible curve \(E_{t_0}=12aK=0\) below: its discriminant as a quadratic in \(g\) has a simple zero at \(h=0\), and the binary image projects densely to \(h\). It can be factored away to cover all curves, recovering the earlier result. For the three moments \((h,g,J)\), with \(J\) the true signed fourth power sum, there is generally no analogous polynomial factorization: this same binary boundary has codimension two. This is precisely the exceptional direction, not permission to discard it.

## 2. The actual exceptional blow-up coordinate, and its divisor terminal

Set \(h=x-y-u+v,\ g=x^2-y^2-u^2+v^2,\ J=x^4-y^4-u^4+v^4\), and use \(L_0=x+y+u+v\) for the unsigned total (not to be confused with the subpower-loss notation \(L\)). Put \(K=(x-y)(x-u)(v-y)(v-u)\ne0\). The exact identities on the physical rows are
\[
 \begin{split}
 E_{t_0}(h,g)&=a h^4+3a g^2+4b hg+4c h^2-4t_0h=12aK,\\
 2h^2 J-g(g^2+h^4)&=-4K(hL_0+g).
 \end{split}                                                    \tag{2}
\]
For the second identity write \(S=x+v,\ M_2=x^2+v^2\); the opposite sums are \(S-h,M_2-g\). For a pair with sum \(S\) and second sum \(M_2\), the third and fourth sums are \((3SM_2-S^3)/2\) and \((M_2^2+2S^2M_2-S^4)/2\). Substitute the third-moment difference to eliminate \(M_2\) when \(h\ne0\) and use the first identity; the remaining coefficient of \(S\) in \(J\) is \(-4K/h\). This gives (2), including \(h=0\) by polynomial identity. The first identity is also the direct four-cross-product factorization as in the [exact curve receiver](support-ordinary-moment-curve-integer-receiver.md).

For \(h\ne0\), a bounded-degree \(\Omega(h,g,J)=0\) can therefore be rewritten in the chart
\[
     U=hL_0+g,\qquad J=\frac{g(g^2+h^4)-E_{t_0}(h,g)U/(3a)}{2h^2}.
\]
Clear the displayed denominators and divide the resulting nonzero polynomial by any common powers of \(h\) and \(E_{t_0}(h,g)\) in its coefficients viewed over \(\mathbb Q[h,g]\) in \(U\) (take the maximal powers when testing the gate). The step is legitimate on every private row with \(h\ne0\): \(E_{t_0}=12aK\ne0\), and a nonzero polynomial stays nonzero under this rational \(J\)-substitution. This yields an exact polynomial \(C(h,g,U)=0\) of bounded degree, polynomial coefficient height if \(\Omega\) initially has it. The ordinary factor divisions have polynomial height (degrees are bounded; \(E_{t_0}\) has fixed leading coefficient \(3a\) in \(g\)). More generally, fix the clearing degree, the powers removed, and the monomial index below. Divisibility by those powers and having that quotient's specialization supported at the one prescribed index are rational linear conditions of polynomial height on the coefficients of \(\Omega\). Impose them together with the original sample's vanishing equations, and use a small rational kernel basis with nonzero coefficient at that index. This gives a polynomial-height representative of the same gate even if the original coefficients were unrestricted.

Suppose its resulting exact specialization is a single nonzero monomial,
\[
                        C(0,g,g)=c_0g^j,\qquad c_0\ne0, \ j\ge0.    \tag{3}
\]
Then these actual rows also cost \(Ln\) at fixed \(t_0\), even if \(\Omega\) contains all of \(\mathcal B_{t_0}\). Indeed \(U\equiv g\bmod h\) gives \(h\mid c_0g^j\) after clearing coefficients. The cubic formula in \(S,M_2\) proves \(\gcd(h,g)\mid2t_0\) exactly. If \(j=0\), \(h\mid c_0\); if \(j\ge1\), compare each prime valuation of \(h\) with that of \(g\) to get \(h\mid c_0(2t_0)^j\). Thus only \(L\) actual nonzero \(h\)'s occur, and each exact \(h\) has \(Ln\) rows by the already verified curve receiver. The \(h=0\) row costs \(Ln\) as well. An example of (3) is \(U=A(h)+B(h)g\) with \(A(0)=0,\ B(0)\ne1\).

The remaining boundary is not claimed paid. If (3) has nonzero roots, primes of \(h\) can land on those roots instead of dividing \(t_0\). Neither the geometric finite fibre in \(U\) above a generic boundary point nor the residue chart in (2) prices all those genuine integer choices. Nor does an arbitrary growing-degree sample polynomial on the original residues necessarily avoid containing this binary curve; this is a real missing condition for a three-dimensional fresh coldness inverse, not a license to use the two-dimensional inverse as if it had three free coordinates.

Regression: `node experiments/ordinary_many_moment_binary_boundary.cjs`.
