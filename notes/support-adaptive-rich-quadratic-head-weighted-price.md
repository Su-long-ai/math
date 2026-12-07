# A global weighted price for adaptive rich quadratic head families

**Unrestricted scalar eighth moment OPEN.** This prices a genuinely adaptive family of physical heads in the original positive octets. There is no requirement that the same quadratic, shift, or square class is used across true levels. The endpoint menu restriction is only local to an original exact level, and comes automatically from a menu of supplied bounded-degree carriers. No character phase or assigned prime has been added.

Let \(A\) be the actual integer alphabet, \(|A|=n\), height \(M\), \(L=M^{o(1)}\); take the fixed polynomial \(f\) integral after clearing a fixed denominator. Let \(T=\sum_C m_C^2\) be the genuine scalar square of the nonnegative native four-root layer weights, each original row weight at most one. For a canonical square family use
\[
 {\cal F}(A_0,B,d)
  =\{x\in A:\ Bx-A_0=d v^2\text{ for some }v\in\mathbb Z\},\quad
 B>0,\ (A_0,B)=1,\quad d\ne0
          \text{ signed squarefree}.
\]
All family coefficients have height \(M^{O(1)}\) uniformly over the supplied models. Write \(m_F=|{\cal F}|\) and consider only rich families \(m_F\ge n^{1/2+\epsilon_0}\) for a fixed \(\epsilon_0>0\). At each original exact \(C\) allow at most \(J\) such canonical families, entirely adaptive across \(C\), and let \(W_{\rm quad}\) be the original opposite-weighted mass of any true selected rows with a physical head in one of these families. The head slot may also be chosen adaptively (the four fixed choices cost a constant). Then
\[
                 W_{\rm quad}
                   \ \ll\ L\sqrt J\,
                        M^{1/16} n^{1/2}\, T^{7/8}.
\]
In particular at \(M\le n^{2+o(1)}\),
\[
                 W_{\rm quad}\ll
                          L\sqrt J\, T (n^5/T)^{1/8}.
\]
A true excess \(T\ge n^{5+\delta}\) cannot place a fixed fraction of weight here when \(J\le n^{\delta/4-\epsilon}\). The same conclusion holds with any fixed-power slack in \(M n^8/T^2\).

## 1. One family is many short physical parameter progressions, not a dense proxy

Take \(v\ge0\) to fix its representation. Since \(d v^2\equiv-A_0\bmod B\) is a unit, the actual values of \(v\) occupy at most \(L\) residue classes modulo \(B\) by the elementary unit square-root bound at each prime power. As \(|x|\le M\), the interval of possible \(v\ge0\) has length \(O(\sqrt{BM/|d|})\), by the elementary square-root difference bound. On a residue \(v=v_0+Bt\), the length of the \(t\)-interval is \(O(1+\sqrt{M/(|d|B)})\), at most \(O(1+\sqrt M)\), and
\[
                x=\frac{A_0+d(v_0+Bt)^2}{B}
\]
is an integer polynomial in \(t\) (choose \(v_0\) satisfying the congruence). Translating each physical \(t\)-interval to start at zero retains polynomial-height coefficients. Use only the actual preimages of \(A\), not all points of the progression; they partition the family, with unique nonnegative \(v\). The composed polynomial \(f(x(t))\) has degree six.

We use [Hughes–Wooley, Theorem 4.1, (4.2)](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf#page=10), which allows any integer polynomial of degree at least three. Its characteristic-function proof gives the needed uniformity for moving polynomial-height coefficients: quantities factored by divisors all have polynomial height. In detail, the scalar four-term zero count for a nonconstant degree-six polynomial is \(L m^2\) by its first difference divisibility. Applying the ordinary raw-gap foliation to four of the eight variables and taking the absolute value of its Fourier identity costs the length \(O(1+\sqrt M)\). At the equal-linear-sum four-slice and nonzero level \(\ell\), the two differences \(x_1-y_1,x_1-y_2\) divide \(\ell\) because the symmetric polynomial difference vanishes if either difference is zero. Fixing the differences leaves a degree-four second-difference equation in \(x_1\) with nonzero leading coefficient. At level zero choose two roots, then \(\Phi(y)+\Phi(s-y)\) is nonconstant (degree six), giving \(O(m^2)\) total equal-linear-sum zero slice. These are exactly the two divisor terms in the cited proof; there is no use of a constant depending on an unbounded induced polynomial coefficient. By the theorem and Minkowski over the \(L\) residue/interval pieces, the actual family sum \(F_F(\alpha)=\sum_{x\in{\cal F}}e(\alpha f(x))\) satisfies
\[
                               \|F_F\|_8^2\ll L M^{1/8}m_F .
\]

## 2. Different canonical families overlap subpolynomially, uniformly across levels

For two reduced distinct branch values \(A_0/B,A'_0/B'\), simultaneous membership gives
\[
           B'd\,v^2-Bd'\,v'^2=B'A_0-BA'_0\ne0.
\]
The variables and coefficients have polynomial height, so this fixed nonzero norm equation gives \(L\) pairs uniformly even in a moving quadratic field: multiply by the first coefficient to make it a binary norm, count ideals of the integer norm by divisors, and use degree-bounded logarithmic unit packing for bounded-height generators. The square discriminant case is the ordinary product factorization. With the same reduced branch value but distinct squarefree classes, there is no common nonvertex root. Equal branch and class define the same family and are counted only once.

Let \(\mathcal H\) be the collection of **all distinct** rich families actually used, over every level and head slot, and put \(H=|\mathcal H|,\ S=\sum_Fm_F\). By the preceding intersection bound and Cauchy at the physical alphabet,
\[
               S^2\le n\sum_{x\in A}\#\{F\ni x\}^2
                      \ll n(S+L H^2).
\]
Since \(S\ge H n^{1/2+\epsilon_0}\), the quadratic error is \(o(S^2)\). Hence \(S\ll n\) up to the usual subpower loss, regardless of how many models were selected in different exact levels. Thus
\[
                    \sum_F\|F_F\|_8^2\ll L M^{1/8}n.
\]
It is precisely this arithmetic overlap fact that permits different models on different levels. It would fail for arbitrary collections of short real intervals.

## 3. Splice preserving the actual opposite level weights

Let \(r_{C,F}\) be the genuine unweighted four-root count at exact \(C\), with one specified head belonging to family \(F\) and other three arbitrary roots in \(A\). Its square sum is
\[
        \sum_C r_{C,F}^2=\int_{\mathbb T}|F_F|^2 |F_A|^6
                    \le \|F_F\|_8^2 T_{\rm full}^{3/4}
\]
for the **full** \(E_8\) of \(A\). Use the original positive scalar representation with \(T=T_{\rm full}\), up to the standard predetermined negligible deletions; an arbitrary separately thinned population is not substituted for \(T_{\rm full}\) on the right. Restricting source rows to the supplied family and only then replacing by \(r_{C,F}\) is an upper bound since original weights are at most one. Cauchy first across the actual \(C\) with the original opposite \(m_C\), then across its at most \(J\) families, and finally summing across all \(F\) and all \(C\), yields
\[
   W_{\rm quad}\le \sqrt J\,T^{1/2}
              \left(\sum_F\sum_C r_{C,F}^2\right)^{1/2}
          \ll L\sqrt J\,M^{1/16}n^{1/2}T^{7/8}.
\]
For the other physical slots and signs the same absolute Fourier products appear; the bounded four-slot sum does not affect the result. There is no choice of a small model after getting a modulus and no invented cross-level independence.

## 4. The actual carrier interface and its limits

For a supplied polynomial-height true raw surface with one physical head having a rational Stein base of degree two, the [multipole rational norm price](https://github.com/Su-long-ai/math/blob/e6b78c74262a54e11f5d599438770b18bf9e9ccc/notes/support-native-stein-rational-boundary-prices.md) handles more than one pole on that head directly. If one pole, complete the square in the actual polynomial head coordinate. The branch value is the reduced \(A_0/B\) above and its signed squarefree class \(d\) has polynomial height by the actual bounded model; since \(Bx-A_0\) is integral, its square root after removing the squarefree part is integral. Every surviving actual head is thus in the stated canonical family.

If the supplied surface has at least \(n^{1+\delta/2}\) true rows and its generic geometric physical head fibre has degree \(d_{\rm raw}\ge4\), the [actual fixed-head Bombieri–Pila price](https://github.com/Su-long-ai/math/blob/806c64423d5024bdc85c071b197c78bd5bac02c6/notes/support-physical-head-linear-degree-cutoff.md) gives \(L M^{1/d_{\rm raw}}\) rows per ordinary head outside boundedly many actual exceptional heads. At critical height this forces at least \(n^{1/2+\delta/2-o(1)}\) true head values after the original \(Ln\) exceptional price, so the model is rich with any fixed \(\epsilon_0<\delta/2\). The family count \(J\) is then the original surface menu per \(C\) up to a fixed factor. Therefore this genuine rational-quadratic-head branch is paid at the original weights under the stated menu slack.

This does not give this family structure on a diffuse stock, or price a supplied positively-genus head Stein, a one-pole rational quadratic head with sparse family and generic fibre degree three, or a degree-one Stein head. An arbitrary nonnegative subpopulation may be compared to its actual full original \(T\), not claimed to supply a large separate Fourier mean by itself.