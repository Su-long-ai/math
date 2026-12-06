# Uncalibrated large eigenline and affine trace packets at one real five-root prefix

**Unrestricted scalar \(E_8\) OPEN.** This is a true critical-height counterfixture to pricing the names of early-fixed-eigenline congruences just from their length, including a fixed relative trace prediction modulo their union. The family itself has only \(\asymp H\) exhibited octets; the **full padded dictionary** has eighth moment of fifth size. There is no fixed-power scalar excess in this construction.

## 1. Exact uncentered matrices and two known eigenlines

Use pure cubes and keep the real first row
\[
 E=(33,15;32,6)
\]
and the same fifth raw root \(2\) on the other row throughout. For integers \(H\le t\le2H\) put
\[
 F_t=(6t^3+1,6t^3-1;6t^2,2).
\]
For any raw quartet \((x,y;u,v)\) define the true cofactor matrix
\[
 M(x,y;u,v)=\begin{pmatrix}x-y&u-v\\u^2+uv+v^2&x^2+xy+y^2\end{pmatrix}.
\]
Its determinant is the actual signed score \(x^3-y^3-u^3+v^3\). In this family
\[
 M_E=\begin{pmatrix}18&26\\1252&1809\end{pmatrix},
 \qquad
 M_{F_t}=\begin{pmatrix}2&6t^2-2\\36t^4+12t^2+4&108t^6+1\end{pmatrix}
\]
both have determinant \(s=10\). All eight raw roots are distinct for \(t\) large. Write \(G_t=\operatorname{adj}(M_E)M_{F_t}\), \(\lambda_t=\operatorname{tr}G_t\) and \(q_t(v)=\det(v,G_t v)\). These are the actual relative matrix and projective eigenline polynomial, with their normal physical signs (no fitted trace or synthetic group constraint).

At the two fixed rational lines represented by \(v_0=(-13,9)\), \(v_\infty=(1,0)\), direct exact expansion gives
\[
\begin{split}
 q_t(v_0)&=-10(27t^2-22),\\
 q_t(v_\infty)&=8(3t-4)(3t+4)(9t^2+19),\\
 \lambda_t&=1944t^6-936t^4-7824t^2+6036,\\
 9\lambda_t-820&=8(27t^2-22)(3t-4)(3t+4)(9t^2+19).
\tag{1}
\end{split}
\]
Thus the eigenline contacts on **both** disjoint actual prime packets below give the *same* exact rational affine forecast \(\lambda=820/9\) in their residue fields. This is a small fixed trace independent of \(H,t\); no large calibration or offset is used. The relative trace is not \(820/9\) over the rationals (it even is integral), and \(\Delta_t=\lambda_t^2-400\) is globally nonsquare for large \(t\), lying between \((\lambda_t-1)^2\) and \(\lambda_t^2\).

The content \(g_t\) of the three coefficients of \(q_t\) divides one fixed nonzero integer for all \(t\). Indeed a common complex zero of these three coefficient polynomials would make \(G_t\) scalar; its exact determinant \(s^2\) then forces \(M_{F_t}=\pm M_E\), impossible since its top-left entry is the constant 2 rather than \(\pm18\). Use the polynomial Bézout identity over \(\mathbb Q[t]\) and clear denominators. Thus the primitive \(Q_t=q_t/g_t\) loses only primes from a single fixed finite set. The two eigenlines can, if desired, both be written as finite integer inputs in the one globally fixed basis \(P=(v_0-v_\infty,v_\infty)\), determinant \(-9\): the old directions become the inputs \(x=1\), \(x=0\) respectively, with the prime 3 removed. The physical relative matrix in that basis is \(P^{-1}G_tP\).

Let \(f_0,f_1,f_2,f_3\) be the four displayed factors on the right side of (1). They are pairwise coprime over \(\mathbb Q[t]\), and each is coprime to \(\Delta_t\): from (1), \(\Delta_t\bmod f_i=(820/9)^2-400=640000/81\) is a nonzero constant. Also all four are squarefree polynomials. Enlarge one finite prime set \(\mathcal S\) to include these resultant/discriminant exceptions, all leading coefficients and constant factors in (1), the content bound, and primes dividing \(9s\). Remove them permanently.

Every prime \(p\notin\mathcal S\) on \(f_0(t)\) gives \(G_tv_0=90v_0\bmod p\). Indeed \(M_Ev_0=(0,5)\) and \(M_{F_t}v_0=(0,45)\bmod f_0(t)\) over rational coefficients. At each of the other three factors, \(G_tv_\infty=(10/9)v_\infty\bmod p\): \(g_{21}=0\) and \(g_{11}=10/9\) follow from \(K=1252/9\) there. The other eigenvalue in each case is reciprocally \(10/9\) or \(90\) because \(\det G_t=100\). In particular these are nontrivial split, distinct-eigenline reductions of the **same** relative matrix and the **same** globally nonsquare discriminant. In fact the full matrix \(G_t\bmod p\) is in a single fixed three-element list: each entry is a polynomial in \(y=t^2\), and the possible values of \(y\bmod p\) here are \(22/27,16/9,-19/9\). So a finite menu even for the complete local relative matrix does not price the varying primes.

## 2. A true simultaneous squarefree supply, with exact valuation one

There are \(\gg H\) integers \(t\in[H,2H]\) for which all four integers \(f_i(t)\) are squarefree outside \(\mathcal S\) and their \(\mathcal S\)-parts have bounded fixed valuations. This statement for these specific degrees needs no conjecture on squarefree values of higher-degree polynomials.

Choose one integer \(t_0\) where all four values are nonzero. Select a fixed progression \(t\equiv t_0\bmod D_0\) fixing every \(v_p(f_i(t))\) at \(p\in\mathcal S\), by taking the exponent in \(D_0\) larger than all four finite valuations there. Enlarge \(\mathcal S\) initially by the small primes through 7; outside it the number of simultaneous forbidden residues modulo \(p^2\) is at most the sum of degrees \(6\), using simple-root Hensel lifting. For a fixed sufficiently large auxiliary \(K_0\), the CRT gives positive density bounded below independently of \(K_0\) on this progression after the tests at \(p\le K_0,\ p\notin\mathcal S\), since \(\prod_{p\notin\mathcal S}(1-6/p^2)>0\). For \(K_0<p\le H/(\log H)^2\), the total number of additional removed \(t\)'s is \(O(H/K_0+H/(\log H)^2)\) by summing \(6(H/p^2+1)\).

For \(p>H/(\log H)^2\), the linear factors cannot be divisible by \(p^2\) at all for large \(H\). For each quadratic \(a t^2+b\), \(a,b\) fixed nonzero, write \(a t^2+b=j p^2\) with \(1\le j\ll(\log H)^4\). At fixed \(j\),
\[
                     (a t)^2-a j p^2=-a b
\]
is a binary norm of a fixed nonzero integer, giving \(O(\log H)\) solutions at the actual polynomial height uniformly in \(j\). As usual the nonsplit case uses ideal divisors and the uniform real-quadratic unit gap, the split case signed divisors. This removes at most \(O((\log H)^5)\) more integers. Choose \(K_0\) above the fixed multiple of the inverse initial density. The surviving family has size \(\gg H\), as claimed.

On it the two actual packet products
\[
 R_0=\prod_{\substack{p\notin\mathcal S\\p\mid f_0(t)}}p,\qquad
 R_\infty=\prod_{\substack{p\notin\mathcal S\\p\mid f_1(t)f_2(t)f_3(t)}}p
\]
are disjoint, \(R_0\asymp H^2,\ R_\infty\asymp H^4\). The squarefree and fixed-valuation conditions ensure these size assertions for the **radicals**, not just the unreduced heights. Their primes have valuation exactly one in their own primitive \(Q_t(v)\) and in the same unshifted affine integer \(9\lambda_t-820\), and are units at the other primitive evaluation. Each of these two packet products varies injectively with the surviving \(t\), since its factors are increasing there and the removed \(\mathcal S\)-parts are fixed.

This remains a genuine no-menu example after discarding any additional predeclared set of \((\log H)^{1+o(1)}\) prime names that depends on this fixed five-input prefix and \(H\), not on the other three unexposed raw roots. For every nonbad prime the count of \(t\)'s with a hit in the four polynomials is \(O(H/p+1)\). Primes above \(O(H^2)\) cannot participate, so averaging removed logarithmic mass, splitting at \((\log H)^4\), gives
\[
 O\left(\sum_{j\le(\log H)^4}\frac{\log j}{j}
       +\frac{(\log H)^{2+o(1)}}{(\log H)^4}
       +\frac{(\log H)^{2+o(1)}}{H}\right)
       =O((\log\log H)^2).
\]
Thus for all but \(o(H)\) of the surviving \(t\)'s the removed product is \(H^{o(1)}\). At a fixed cleaned packet, restoring supported factors of polynomial height from at most \((\log H)^{1+o(1)}\) named primes costs \(H^{o(1)}\) choices by the elementary Euler-product Rankin bound; the original packet was injective. Hence there are still \(H^{1-o(1)}\) distinct cleaned names at the very same five raw roots.

## 3. Critical-height placement and what this does not prove

Pad to a true dictionary \(A_H\) with the initial interval \([1,\lfloor H^{3/2}\rfloor]\) and the three moving roots of each \(F_t\) under discussion. Then \(n\asymp H^{3/2}\), \(M\asymp H^3\asymp n^2\). In particular the two disjoint known-eigenline products have sizes \(n^{4/3-o(1)}\) and \(n^{8/3-o(1)}\), on actual records with a common fixed five-root prefix and a common exact affine trace forecast at every prime in their union.

For completeness the original full dictionary has \(T_8(A_H)\asymp n^5\), independently of the sparse exhibited family. The initial interval alone has \(\gg N^5\) by Cauchy over its four-sum support of size \(O(N^3)\), \(N=\lfloor H^{3/2}\rfloor\); its \(O(N^5)\) upper is also the ordinary unconditioned interval case of [the exact interval major/minor calculation](https://github.com/Su-long-ai/math/blob/7d13491766c82d78c17ed2455bd5feab6bb842fa/notes/support-interval-second-recut-sharpness.md). For the \(O(H)\) extras, Hughes–Wooley, [Theorem 4.1, (4.2)](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf#page=10) gives \(\ll M^{1+\varepsilon}H^4=H^{7+3\varepsilon}=o(N^5)\) for a fixed \(\varepsilon<1/6\). Minkowski then gives the upper; the interval lower already holds inside \(A_H\). Our actual fixed-prefix family consists of only \(\gg H\) selected original octets, not \(n^5\) selected octets. Neither the late prime names nor an exact unconstrained affine trace prediction were made early by this construction. There is no claim of a physical excess, an additional old CM calibration, or a contradiction to the normal over-integer-height CRT criterion. Indeed the product of both packets is comparable to the true size of the **nonzero** affine error \(9\lambda_t-820\), not larger than it.

[Exact regression](../experiments/check_support_primitive_eigenline_mahler.py) checks the four-factor identity, uncentered matrices, finite rational input basis, common nonsingular local relative trace and \(1{,}131\) true good prime contacts on signed-private actual octets.
