# The singular square-root pivot in the degree-nine quadratic gap subfield is paid

**Unrestricted scalar theorem OPEN.** After the [degree-nine cubic sum coordinate](https://github.com/Su-long-ai/math/blob/a59e5a68b40a0f50d2d8ab42e5714edd7d806695/notes/support-nonpure-degree-nine-r3-shape-finite.md), consider the degree pattern \((\deg r,\deg W,\deg Z)=(6,9,8)\) on the same nonpure genus-zero one-place Picard chart. In the index-two projection \([\,\overline{\mathbb Q}(t):\overline{\mathbb Q}(r,Z)\,]=2\), the singular square-root pivot \(\eta=-12d\) has an absolute finite level palette and therefore costs \(Ln^4\) true octets. A second smaller branch, \(\eta=C_0=0\), is empty. The remaining index-two open chart and the entire birational projection remain unpaid.

## 1. Exact polynomial reduction

Use \(r=J+K,\ W=J-K\) as before, so
\[
             3rW^2=4(\ell-f(Z))-r^3-4\kappa r .
\]
The nontrivial automorphism of the quadratic function-field extension permutes the two sheets and fixes the unique \(t\)-infinity pole of \(r\). On \(\mathbb P^1_t\) it is therefore an affine involution; translate so it is \(t\mapsto-t\). Both \(r,Z\) are even. The last displayed identity implies \(W^2\) is even, hence the ninth-degree \(W\) is odd. In the degree-three section \(r^3+\{\text{degree at most two}\}\), the odd part is \(W(\lambda r+\mu Z+\nu)\) and vanishes; the distinct degrees force the three coefficients to be zero. The \(W^2\) term must be nonzero to cancel the leading \(r^3\). Thus \(W^2\) is a cubic in \(r\) plus a degree-two polynomial in \(r,Z\). Denote its coefficient of \(Z^2\) by \(\eta\).

Use the quadratic invariant parameter, translate it to depress \(r\), and divide the affine raw coordinates by the cubic leading coefficient. Write \(r=s^3+ps+q\). The fourth-degree \(Z(s)\) is primitive over this cubic \(r\)-field; its trace is \(-3r\eta/4\) from the monic cubic obtained upon substituting the section. Thus the trace-free basis gives
\[
 Z=(Ar+B)s+C_0(s^2+2p/3)-\eta r/4.
\]
Here \(A\ne0\); scaling \(s\) and the affine coordinates once more makes \(A=-3\) over \(\overline{\mathbb Q}\), preserving \(\ell^2/\kappa^3\). All this is shape normalization, not an alteration of any original physical octet. The original involution fixed-point value becomes \(d\) in the depressed, rescaled \(s\)-coordinate. Because \(W\) is odd in the earlier affine parameter and its normalized highest coefficient has square \(36\), it follows that
\[
     P(s):=\frac{4(\ell-f(Z))-r^3-4\kappa r}{108r}=(s-d)Q_4(s)^2,   \tag{1}
\]
with \(Q_4\) a monic quartic. The identity remains necessary if that quartic has repeated roots or a root at \(d\).

At \(r=0\), substitute \(Z_0=Bs+C_0(s^2+2p/3)\). The resultant \(\operatorname{Res}_s(s^3+ps+q,X-Z_0)\) is exactly \(X^3+\kappa X-\ell\): the full monic cubic identity in \(Z\) over the variable \(r\) reduces to this equality at \(r=0\). This is a coefficient equality even at repeated roots. It determines \(\kappa,\ell\) polynomially from \(B,C_0,p,q\), and \(P(s)\) is indeed a monic degree-nine polynomial in \(s\). Thus the top four equations in (1), comparing powers \(s^8,\ldots,s^5\), determine the four lower coefficients of \(Q_4\), successively linearly with coefficient 2. Let \(F_i\) be the residual on \(s^i\), \(0\le i\le4\).

## 2. Exact singular pivot \(\eta=-12d\)

The [readable symbolic certificate](https://github.com/Su-long-ai/math/blob/2cf4f158123c761955059722f2ffca0a12213ef7/experiments/check_support_degree_nine_r6_index2_pivots.py) first verifies that \(F_4\) has degree one in \(q\) with coefficient \((12d+\eta)^2/192\). On the actual singular pivot \(\eta=-12d\),
\[
            F_4=-(-36BC_0-18C_0^2d+C_0+6d^2+2p)/216.
\]
Solve \(F_4=0\) for \(p\). With this \(p\), \(F_3=0\) is affine with nonzero constant coefficient of \(q\), so solve that as well. The remaining three numerators \(f_i(B,C_0,d)\) have \(B\)-degrees \(4,3,2\) for \(i=0,1,2\). The exact integer resultants
\[
       \operatorname{Res}_B(f_2,f_1),\qquad \operatorname{Res}_B(f_2,f_0)
\]
have total degrees \(20,25\) in \((C_0,d)\), with gcd a nonzero constant. Thus their common zeros are finite even over \(\overline{\mathbb Q}\). For any such pair, \(f_0\) has constant **leading** \(B^4\) coefficient \(-15116544\), so there are at most four \(B\)'s. This check is stronger than primitive coefficient-content in \(B\): content alone would not exclude an isolated base point at which every coefficient vanished. All other normalized coefficients and \(\kappa,\ell\) are then fixed by the triangular solves. The shape palette is finite with absolute size.

## 3. A separate empty corner and remaining ledger

For \(\eta=C_0=0\), the same system gives \(\kappa=B^2p\), \(\ell=-B^3q\); nonpure means \(Bp\ne0\). If \(d=0\), \(F_4=-p/108\) is impossible. Otherwise solve \(F_4\) for \(q\); the next equation \(F_2=0\) forces
\[
       p=-729d^5/[16(27d^3+2)],
\]
where the denominator cannot vanish by the unsolved \(F_2\) equation and \(d\ne0\). Subtract the \(B^2\) multiple of \(F_3\) from \(F_1\); the resulting \(B\)-coefficient is \(p/324\ne0\), yielding
\[
       B=-27d^3(54d^3-5)/[64(27d^3+2)].
\]
The remaining actual \(F_3,F_0\) numerators have degrees 12 and 18 and gcd 1 in characteristic zero. Thus this corner is empty, not merely bounded-height.

As in the [earlier real level price](https://github.com/Su-long-ai/math/blob/a59e5a68b40a0f50d2d8ab42e5714edd7d806695/notes/support-nonpure-degree-nine-r3-shape-finite.md#4-real-count-and-limits), a universal finite normalized \(\ell^2/\kappa^3\) palette for fixed original \(\kappa\ne0\) means finitely many original \(\ell\)'s. Choose the true head and a true third root, pay the nonzero binary completion, and then the opposite exact level: \(Ln^4\) physical octets, before choosing any actual lag prime, uniformly for polynomial-height drifting coefficients. No liveness or signed lower is inferred. The open index-two chart has \(12d+\eta\ne0\), where \(F_4\) solves \(q\) but four equations in the remaining five shape variables persist. Also when \(\overline{\mathbb Q}(r,Z)=\overline{\mathbb Q}(t)\) no quadratic invariant parameter is available; the entire calculation here is inappropriate there.
