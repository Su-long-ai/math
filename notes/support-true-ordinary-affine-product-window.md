# True superlinear ordinary-prime packets with no linear-zero escape, plus the affine overheight packet

**Unrestricted scalar \(E_8\) OPEN.** This is a new positive joint selector at critical (or sufficiently near-critical) raw height, using a two-dimensional restriction bound only for the genuine **exact ordinary-diagonal**. It creates a separate linear CRT decoder at a physical fifth root, not a replacement for the anonymous affine prime names. The two kinds of successful primes are in disjoint banks on the same jointly selected octets.

Let \(M\asymp n^2\), \(A\subset[-M,M]\cap\mathbb Z\), \(f(u)=u^3+\kappa u\) fixed, and \(T_8\ge n^{5+\delta}\) be the original moment with its original nonnegative product weights (unweighted is enough). Use actual differences of two ordered chord scores \(s\ne0\), with \(E=(x_1,x_2,x_3,x_4)\), geometric signs \(+,-,-,+\), and write
\[
 \ell_E=x_1-x_2-x_3+x_4,\qquad
 X_E=N_E/s
\]
for the genuine ordinary defect and the genuine CM abscissa. The \(s=0\) and known branch coincidences are already \(Ln^4\) via the physical cubic fourth moment/split-fibre accounts, with \(L=M^{o(1)}\), so let \(T\asymp T_8\) be the retained original square mass. Initial arbitrary symmetric unary masks keeping substantially the same mass are allowed, but not arbitrary coupled masks in the Cauchy step.

Fix \(K\ge2\) and choose \(K\) disjoint positive-log-width ordinary prime windows \(p_\nu\in[n^{\epsilon_\nu},n^{\gamma_\nu}]\), all inside \((n,n^{1+\delta/(16K)})\). Take
\[
 \kappa_0=1-\delta/(16K),\quad R_o=\lfloor n^{\kappa_0}\rfloor,\quad a=R_o+1 ,
\]
and a disjoint affine window \(q\in[n^{\epsilon_a},n^{\gamma_a}]\) with \(1+\delta/4<\epsilon_a<\gamma_a<1+\delta/2\). Let \(R_a\to\infty,\ R_a=(\log n)^{o(1)}\); a large fixed \(R_a\) also works. Then for one common list of nonzero integers \(j_\nu,\ |j_\nu|\le R_o<a\), a positive proportion of the **same original physical pairs** simultaneously has:

* one true superlinear \(p_\nu\) in each ordinary window with
  \[
                      p_\nu\mid a(\ell_E-\ell_F)+j_\nu ;
  \tag{1}
  \]
* \(\gg R_a\) distinct actual superlinear primes in the affine window with total product \(\ge n^{cR_a}\), each hitting one of the true \(D_j=N_E+js-N_F\), \(j\in\{-R_a,\ldots,-1,1,\ldots,R_a\}\). The associated unreduced product of \(I_j=-2D_j((N_E+js)N_F+s^2)\) has the same complete mixed lower and small-factor zero-prefix decoder as [the affine overheight note](https://github.com/Su-long-ai/math/blob/7a0f78da04e84d86bca6345ca03ca2607d635689/notes/support-affine-overheight-medium-prime-union.md), with that symmetric shift menu.

The first two named ordinary primes, given the actual upper shore and one actual target root of prescribed slot, read the other real shore in \(L\) ways after a true signed-cancellation cut. This is a decoder given names, not a bound on their number. The prime windows may be chosen so \(\epsilon_1+\epsilon_2>2+\mu\) for \(M\le n^{2+\mu}\) with sufficiently small fixed \(\mu\), and the same proof works whenever the ordinary bound below has positive power saving.

## 1. The exact diagonal cost and the essential fractional shift

Lai–Wu, [Theorem 1.1](https://arxiv.org/abs/2611.32210), bounds the actual simultaneous exact-score and exact-ordinary-diagonal mass by
\[
 T_{\ell}=\sum_{s,\ell}\Big(\sum_{E:s_E=s,\,\ell_E=\ell}w_E\Big)^2
 \ll M^{1/2-\rho}n^4\ll n^{5-\vartheta}
\tag{2}
\]
for fixed \(0<\rho<1/47500\) (and a fixed \(\vartheta>0\) at critical height, absorbing constants). The lower-degree term \(\kappa u\) is eliminated by a shear of the two torus frequencies. Negative raw roots may be separated and reflected via Minkowski, as usual. Here (2) applies only to the two genuine exact-equality constraints, never to the unrestricted scalar moment. Independently the exact \(N_E=N_F\) component costs \(Ln^4\) by the true \((s,N)\) receiver.

In (1) the normalized shift is \(j_\nu/a\), not an integer. Thus \(a\Delta\ell+j_\nu\) is **nonzero over the integers for every possible exact pair** if \(j_\nu\ne0\), including when \(\Delta\ell=0\). Without this denominator, there would be an entire exact-zero contribution for every fixed integer shift; the estimate (2) for the diagonal would not pay all the shifted zeros over superlinear prime names. The denominator is fixed globally and invertible at every measuring prime. Each nonzero (1) expression is of polynomial height \(O(aM)\); so each fixed ordinary shift can attach only boundedly many prime names in its own window, even after all selections.

## 2. Positive tensor and the complete boundary ledger

On each real square at exact \(s\), fold the same row weights into \(\prod_{\nu=1}^K\mathbb F_{p_\nu}\times\mathbb F_q\) by \((\ell\bmod p_\nu,\,X\bmod q)\). The independent boxes of translating shifts are \(j/a\) in coordinate \(\nu\) and \(j\) in the final coordinate. Set \(w_R(j)=R+1-|j|\) on \([-R,R]\). The exact product Fejer identity is the ordinary squared norm of the sum of all translations in \([0,R_o]^K\times[0,R_a]\); Cauchy on the product group is its lower
\[
 \sum_{\mathbf j,k}\left(\prod_\nu w_{R_o}(j_\nu)\right)w_{R_a}(k)\,
 \sum_{\mathbf z}\mu(\mathbf z)\mu(\mathbf z+(\mathbf j/a,k))
 \ \ge\
 \frac{(R_o+1)^{2K}(R_a+1)^2}{q\prod_\nu p_\nu}\,\|\mu\|_1^2.
\tag{3}
\]
The sign of an ordinary shift can be reversed depending on the folded representation; the window is symmetric and we consistently name it as in (1). The affine signs likewise use \(D_j=N_E+js-N_F\).

Use the finite family of unary affine flags of the [overheight note](https://github.com/Su-long-ai/math/blob/7a0f78da04e84d86bca6345ca03ca2607d635689/notes/support-affine-overheight-medium-prime-union.md), now for the symmetric shift menu (including all distinct unit companion comparisons). The same exact absolute flag values and \(O(R_a^2)\) harmonic losses are negligible. One may require isolate each measured root in the original residue dictionary at its own superlinear prime by the same unary argument; this is optional. Weight (3) by \(\log q\prod \log p_\nu\) and sum over the disjoint genuine prime windows and original \(s\). By their reciprocal prime sums the lower is
\[
                  \gg T\,R_o^{2K}R_a^2(\log n)^{K+1}.
\tag{4}
\]
All constants may depend on the fixed exponent margins and \(K\). The following estimates compare genuine physical pair weights to (4), before choosing any shifts.

* On \(\Delta\ell=0\) only all-zero ordinary shifts can contribute, since \(p_\nu>R_o\). With affine nonzero exact expressions each affine weighted log sum is \(O(R_a^2\log n)\). The resulting extra factor versus (4) is at most
\[
 O\big((T_\ell/T)n^{\Gamma-K\kappa_0}\big),\qquad
                  \Gamma=\sum_\nu\gamma_\nu .
\]
This is a fixed power small by (2); logarithmic factors only help or are harmless.
* Rows with exact \(\Delta N=N_E-N_F=0\), or any exact affine \(D_j=0\) or \(I_j=0\) in the menu, have total actual weight \(O(R_a L n^4)\), uniformly before attaching names. If \(\Delta\ell\ne0\), all ordinary expressions (including with \(j_\nu=0\)) have bounded log-divisor sums, and their weighted product is \(O(R_o^{2K}\log^K n)\). Give the affine coordinate the crude ceiling \(O(R_a^2 n^{\gamma_a})\). Loss versus (4) is power small by \(\gamma_a<1+\delta\). If \(\Delta\ell=0\), allow all ordinary prime names too but only their zero shifts, amount \(O(R_o^K n^\Gamma)\). The loss is power small by \(\Gamma-K\kappa_0+\gamma_a<1+\delta\). This accounts in particular for the **joint all-zero corner**; it is not multiplied by a gratuitous independent fitting of two moments.
* On the remaining actual pairs, every exact expression at any allowed shift, including affine or ordinary zero shifts, is a nonzero polynomial-height integer. If any shift is zero, its Fejer weight is \(O(R)\) instead of the full \(O(R^2)\) shift sum in that coordinate. Each true divisibility supplies only \(O(\log n)\) total attached log by the exact integer divisor bound, at either zero or a nonzero shift. Thus the whole zero-shift-coordinate boundary is \(O((R_o^{-1}+R_a^{-1})T R_o^{2K}R_a^2(\log n)^{K+1})\), negligible.

In our explicit choice \(\Gamma-K\kappa_0<\delta/8\), so all the stated inequalities have fixed slack. None of the deletions reuses (3) on an arbitrary coupled mask.

## 3. Fix the ordinary shifts; retain the affine menu

The remaining main mass has all nonzero shifts. Average over the \(K\) ordinary shift indices with their Fejer weights of total \(O(R_o^{2K})\). This gives one common list of nonzero \(j_\nu\) retaining \(\gg T R_a^2(\log n)^{K+1}\) over the actual ordinary prime names and full affine menu with its weight. Since each affine shift weight is \(\le R_a+1\), the unweighted affine total is \(\gg TR_a(\log n)^{K+1}\).

At these fixed ordinary shifts every real pair has total possible ordinary attachment weight \(O_K(\log n)^K\) from its actual nonzero integers (1). Independently the total affine attachment log is \(O(R_a\log n)\) by the actual heights of all its nonzero \(D_j\)'s. An affine prime can hit at most one shift since \(q\nmid s\), \(q>2R_a\). The true absolute log budget therefore forces a fixed positive fraction of the original **physical** pairs with an ordinary \(K\)-tuple and affine union of log at least \(cR_a\log n\), not just a large number of artificial attachments. Each ordinary bank has only \(O(1)\) names per true record now, and the original cancelled/aliased-root component can be paid after all actual attachments: it has \(O(L(n^2\sqrt T+n^{1/2}T^{3/4}))\) mass by the same exact-cancellation and same-sign Hölder estimates as [the Gaussian packet](https://github.com/Su-long-ai/math/blob/a3453ef4e8bb0568bdfce9c18e67e26253a2f747/notes/support-plus-gaussian-tangent-joint-prime.md). Opposite signed physical endpoints with raw values negatives rather than equals may also be deleted: \(f\) is odd and their scores cancel with the same \(O(n)\) first-pair count. Every pair discarded this way gets at most its own \(O(R_a(\log n)^{K+1})\) valid attachment weight, so the loss is \(o(TR_a(\log n)^{K+1})\).

Given the first two actual ordinary primes, the two congruences (1) determine \(\Delta\ell\) by integer CRT in its **actual** \(O(M)\) range. Their product \(>n^{2+\varepsilon'}\) is larger than that interval. With the genuine first four roots and a specified fifth raw root in the target, the remaining three signed integers \(u,v,w\) have their exact ordinary sum \(S\) and exact cube sum \(C\) determined by the two real levels and that fifth root. Then
\[
                 (u+v)(v+w)(w+u)=(S^3-C)/3 .
\]
Its zero exceptional would be one of the exact cancelled-root pairs removed above. Nonzero gives \(L\) possibilities by signed divisor allocation, and then the three actual roots are determined by the three pair sums. In particular it is not a conjectured small representation count for one ternary score without its ordinary sum. Given the same marked subset, the full affine mixed lower follows from the actual high-union/coupled-mask argument of the affine note, with the same unary flags, symmetric shifts and \(n^{o(1)}\) exact comparison costs. The true ordinary pair names, and independently the new affine packet prime names, are still unpriced. The mixed argument still uses the correct coupled null, not a gain asserted by changing the baseline.

[Regression](../experiments/check_support_true_ordinary_affine_product_window.py) independently checks the positive product-window identity on folded actual rows, plus one genuinely eight-distinct matched integer with two separate ordinary prime contacts, exact overheight linear CRT, fixed-five ternary factorization, and simultaneous true affine marks. It is not a numerical test of scalar excess.


## 4. The ordinary primes can be taken above the entire raw height, with exact valuation one

The proof of §2 uses only the difference \(\Gamma-K\kappa_0=\sum_\nu(\gamma_\nu-\kappa_0)\) in the boundary budgets. There is no separate upper restriction on the sizes of the ordinary \(p_\nu\) once their fractional denominator \(a=R_o+1\) can grow. For any fixed \(G>C+1\), take the ordinary prime exponents in small disjoint intervals all just above \(G\), and \(\kappa_0\) just below \(G\), with \(\Gamma-K\kappa_0<\delta/8\) as before. Keep the affine measuring band as in §3, now well below all ordinary windows. All flags and actual divisor estimates still have polynomial height, with fixed height exponent depending on \(G\); the \(\ell\)-diagonal input (2) is unchanged. This proves the same simultaneous theorem with arbitrarily large fixed exponents for the **ordinary** prime bank. It does not extend the raw \(M\)-range needed for (2).

Now \(p_\nu>8M\), so **one named ordinary prime** instead of two reads the whole real \(\Delta\ell\) from (1). Together with five actual physical inputs it gives the same \(L\) completions. In addition \(p_\nu^2>|a\Delta\ell+j_\nu|\) on every physical pair once \(n\) is large, because \(2\epsilon_\nu>\kappa_0+C\), so each successful ordinary mark has literal valuation one in its own integer and is the unique \(p\) in that window dividing that prescribed integer. The modulus also exceeds every nonzero early integer of adequately bounded *fixed* height exponent. This does not allow an unverified early test involving the newly chosen huge \(a,j_\nu\) to be treated as if it had the same height bound: these are actual, public, but large calibrations. There is still no upper on how many such late prime names occur.
