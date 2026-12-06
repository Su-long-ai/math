# Old named depth and fresh joint characters on the same private rectangle

**Unrestricted \(E_8\) remains open.** On the actual original named-depth cells of [the folded rectangle theorem](https://github.com/Su-long-ai/math/blob/4f13577188adb81d30a3158eacdf87a2c698afc6/notes/support-named-depth-rectangles-and-kummer-family.md), one can make the independent second-prime shifts run at a genuinely **superlinear** dyad. The literal rectangle holonomy is a deep power at the old named prime, yet its two distinct words \((\mathcal R,\mathcal R-1)\) mix jointly on the actually marked, sixteen-root rectangles at the fresh prime. We preserve the fixed original normalization of the rectangle. This proves no above-model signal, no price for the fresh prime names, and no super-fifth **unmarked** count at the superlinear dyad.

## 1. Same fixed physical source, two actual shifts at the marked prime

Use the notation of the linked theorem: old bins \(\mathcal A_i\times\mathcal B_i\) at fixed \(p,h,j\), with true (nonzero) level \(s\) in \(i\), fixed masses \(A_i,B_i\ge n^{1+\rho}\) where \(\rho=\delta-c-\eta>0\), \(W_0=\sum_iA_iB_i\ge n^{5+\delta-c-o(1)}\), and \(\sum_i(A_i+B_i)\le 2n^{4+o(1)}\). All exact \((s,N)\) fibres have multiplicity \(L=n^{o(1)}\); all sampled quantities have polynomial height \(M\le n^C\). Each bin is a complete product with its fixed physical weights. If needed, discard rows with an internal repeated raw root *before any fresh projection*: the bound \(Ln\) per level for such rows costs \(O(Ln/\min_i(A_i,B_i))W_0\) via the same bound per bin. (A bin subset of repeated rows still has \(\le Ln\) mass.) Lower \(y/s=j\) was already trimmed in the linked theorem.

Pick fresh \(Q=n^{1+\beta}\) with \(0<\beta<\rho\); use odd primes \(q\in[Q,2Q]\) or any fixed positive-density progression of them. Choose a common positive power of 2, \(\tau>2\max_E |N_E|\), at polynomial height. Let \(D=\lceil(\log(3n))^2\rceil\). For normalized abscissae \(x/s\) on the first shore and \(y/s-j\) on the other, on \(q\nmid s\) run both Fejér shift averages with step \(\tau\) and positions \(1,\ldots,D\). By choice of \(\tau\), each internal marked dividend \(x'-x-k_A\tau s\) and \(y'-y-k_B\tau s\) is a nonzero integer for every allowed position, **before** any score incidence: \(|k\tau s|\ge\tau>2\max|N|\). The actual residue increments \(a=k_A\tau,\ b=k_B\tau\bmod q\) are units. This removes the obstruction to using a superlinear dyad in the unsalted Fejér proof, without replacing the true folded integer by a new one (the fold itself still uses the same old \(j\)).

Before the two positive squares, trim any residue of mass exceeding \(n^\epsilon A_i/q\) on the first shore and \(n^\epsilon B_i/q\) on the second, with fixed \(\epsilon>0\) small. Here and below the weights on the retained vertices are unchanged. For example, with original first-shore residues \(\mu_A\), the divisor ledger gives
\[
 \sum_q(\log q)\sum_u\mu_A(u)^2\ll (\log M)A_i^2+L Q A_i.
\]
The first term counts only true \(x\ne x'\) and follows by \(\sum_{q\mid x'-x}\log q\ll\log M\); the second counts true equal abscissae and uses the exact \((s,N)\) bound. Thus, over bins and with principal weights \(\log q/q\), the loss from the deleted first-shore mass times \(B_i\) is \(\ll n^{-\epsilon}\bigl(W_0\log M+LQ\sum_i B_i\bigr)=o(W_0)\). The same holds on the other shore. The normalization always stays \(1/(A_iB_i)\); on the principal term the loss of \(A_{iq}^2 B_{iq}^2/(A_iB_i)\) is bounded by twice the sum of the two one-shore losses. The \(q\mid s\) exclusion costs \(O(W_0\log M/Q)\) in this normalization.

One may also require ordinary native raw and score injection against the ambient dictionary: for any one root, \(O(n)\) dyad primes identify it with another root through nonzero integer raw or score differences; take the before-projection unary screen. Any exact score coincidences caused by the fixed depressed cubic are confined to boundedly many raw values (the fixed constant cofactor equation), which can first be paid by the \(Ln\) fixed-root count. A signed version of this optional statement requires absence of exact signed duplicates; no such strengthening is necessary below. The principal average loss from the ordinary screen is \(O(W_0 n\log Q/Q)=o(W_0)\).

The Fejér product with the earlier normalized triangular weights has principal contribution \(\gg W_0\) with outer fresh weights \(q\log q\). Its two diagonal errors are \(\ll W_0\log M/D+LQ\sum_i(A_i+B_i)/D=o(W_0)\), by the same exact zero/native alias calculation in the linked theorem, using the original array to upper bound any post-trim diagonal. The dividends are never exact zero by construction. Consequently choose one **global** pair \(1\le k_A,k_B\le D\) with fresh marked weight \(\gg W_0\) from actual \(x'-x\equiv as,\ y'-y\equiv bs\bmod q\). Denote the corresponding physical normalized residue-pair weights by
\[
 C_A(u)=\mu_A(u)\mu_A(u+a),\qquad C_B(v)=\mu_B(v)\mu_B(v+b).
\]
Here \(\mu\) now refers to the retained residues at the indicated \(q,i\); no abstract lift is counted by this product. At fixed \(i,q\) the atom is the true four-row product divided by the **original** \(A_iB_i\); at fixed \(q\) the total sums these atoms over \(i\). We will use
\[
 \|C_A\|_2\le(n^\epsilon A_i/q)(\textstyle\sum C_A)^{1/2},\quad
 \sum_q\log q\,\sum C_A\ll A_i^2\log M,\quad
 \sum C_A\le n^\epsilon A_i^2/q, \tag{1}
\]
and likewise for \(B\). The middle bound holds on the selected **global shifts** by the actual nonzero polynomial-height shift dividends. Each marked rectangle has \(O_{C,\beta}(1)\) possible \(q\)'s by either of its dividends. Its converse is not assumed.

## 2. The joint full native kernel, and removal of genuine dead loci

For \(\mathfrak P(u,v)=(v-u)(1+uv)\) the literal rational holonomy over the fresh chart is
\[
 R(u,v)=\frac{\mathfrak P(u,v)\mathfrak P(u+a,v+b)}
               {\mathfrak P(u,v+b)\mathfrak P(u+a,v)}.
\]
This is the reduction of the same \(\mathcal R\) as in the old cell; the \(2s^3\) factors cancel. In fact, with \(T(z)=2z/(1-z^2)\) it is the rational projective cross ratio of \(T(u),T(u+a),T(v),T(v+b)\). This uses the exact identity \(T(v)-T(u)=2\mathfrak P(u,v)/[(1-u^2)(1-v^2)]\), interpreted projectively at a pole. Direct determinant expansion also gives
\[
 R-1=\frac{ab(1+u(u+a))(1+v(v+b))}
              {\mathfrak P(u,v+b)\mathfrak P(u+a,v)}. \tag{2}
\]
For nonzero actual \(r=x'-x,\ t=y'-y\), the same exact identity before reduction has numerator \(rt(s^2+xx')(s^2+(y-js)(y'-js))\) over the product of the two \(\Delta B\) cross terms. Thus (2) is not an independent-field surrogate.

On the entire field define \(K(u,v)=\chi(R(u,v))\chi'(R(u,v)-1)\) for arbitrary multiplicative characters \((\chi,\chi')\ne(1,1)\), using zero if any literal corner is zero, or \(R-1=0\), including when a character is principal. For any fixed nonzero \(a,b\), there are \(O(1)\) exceptional rows \(u\), including \(0,-a\) and roots of \(1+u(u+a)\), and rows with a collision at either of the two marked places
\[
 v=-1/u \quad\text{(numerator)},\qquad v=-1/u-b\quad\text{(denominator)}.
\]
Indeed the potential corner sites are among those two, \(-1/(u+a),-1/(u+a)-b,u,u+a,u-b,u+a-b\). Equalities with a marked place are nonidentities of bounded degree for \(a,b\ne0\), even for \(a=\pm b\); collisions with the two fixed roots of \(1+v(v+b)\) likewise cost \(O(1)\) rows. For a remaining row choose the denominator mark when \(\chi\chi'\ne1\), or else the numerator mark (\(\chi\ne1\)). Its local character exponent is respectively the nontrivial \((\chi\chi')^{-1}\) or \(\chi\). For all but \(O(1)\) other rows, that place is not any corner site of the other row, since each listed site is a nonconstant fractional linear function of the other row parameter. The common unary \(v\)-factor causes no conflict at the mark. The off-exceptional Gram entry is \(O(\sqrt q)\) by the [rank-one multiplicative Weil bound](https://web.math.princeton.edu/~nmk/multp5.pdf): combine the characters as powers of one generator of the character group and use the private place, with bounded total number of distinct singularities (independent of orders). Changing from the rational expression to the full literal gate deletes only \(O(1)\) finite points per pair of good rows. Remaining Gram entries are \(O(q)\); the \(O(1)\) exceptional rows also have operator norm \(O(\sqrt q)\) by direct Hilbert–Schmidt. Schur on the good Gram block proves
\[
                          \|K\|_{2\to2}\ll q^{3/4}. \tag{3}
\]
No projective branch exclusions such as \(q\equiv1\bmod4\) are needed here.

The dead/native nonunit loci in (2) are \(O(1)\) columns per nonexceptional row, and \(O(1)\) entire exceptional rows. For example a bad-column gate costs at most \(\ll \|C_B\|_\infty\sum C_A\); with \(q\log q/(A_iB_i)\) and (1) the sum costs \(\ll n^{2\epsilon} W_0\log M/Q\). Reverse roles for entire exceptional rows. This proves a same-weight liveness cut, not extension by angular components. Retain only the native-live points from now on.

## 3. Joint fresh mixing, fixed old depth, actual privacy

By (1) and (3), *with any varying choice of nonprincipal pair* \((\chi_q,\chi_q')\), the sum over \(q\) of absolute values of the signed marked contributions at that \(q\) is
\[
 \ll n^{2\epsilon}Q^{-1/4}
   \sum_i \Bigl(\sum_q(\log q)\sum C_A\Bigr)^{1/2}
          \Bigl(\sum_q(\log q)\sum C_B\Bigr)^{1/2}
 \ll n^{2\epsilon}Q^{-1/4} W_0\log M .
\]
This is an \(L^1\) over actual prime names on the **same weights**, not cancellation among primes. It holds also with the optional unary screens above.

All sixteen raw roots can be required distinct at power-small cost. For a repeat within the \(E,E'\) shore, the total first-shore collision mass summed against \(\log q\) is \(\ll Ln A_i\log M\): given one real row, the fixed raw root determines at most \(Ln\) other true rows, and attach \(q\) only through the nonzero real shift dividend. The mass on the other shore at each \(q\) is at most \(n^\epsilon B_i^2/q\). Thus the cost after multiplying \(q\log q/(A_iB_i)\) is \(\ll n^\epsilon L n B_i\log M\), negligible by \(A_i\ge n^{1+\rho}\). For a repeat across shores, the pair of colliding rows has weight \(\ll Ln A_i\); once those rows are fixed, the two mates have weight \(\le(n^\epsilon A_i/q)(n^\epsilon B_i/q)\). Summing the actual prime weights gives cost \(O(n^{2\epsilon}Ln\sum A_i)=o(W_0)\); this works for all four combinations of sides, since fixing either row fixes its mate's residue. Internally repeated roots were removed before positivity. Moreover for any fixed prime exponent \(\ell\), we can require *global independence of the two words* \(\mathcal R,\mathcal R-1\) in \(\mathbb Q^\times/\mathbb Q^{\times\ell}\). Freeze the two true upper rows \(u,u'\) and the first true lower row \(v\); now let its distinct lower mate have unknown exact rational \(z\). The determinant identity reads
\[
 \mathcal R(z)=C_0\frac{\mathfrak P(u',z)}{\mathfrak P(u,z)},\qquad
 \mathcal R(z)-1=C_1\frac{\mathfrak P(v,z)}{\mathfrak P(u,z)}
\]
for known nonzero \(C_0,C_1\), since \(u'\ne u\). Each of \(u,u',v\) gives a pair of distinct rational projective roots \(w,-1/w\) (including infinity if \(w=0\)). All six sites are distinct: equality between two centers is excluded by (1) of the linked theorem or the nonzero first-shore fresh shift; a reciprocal collision would force \(w^2=-1\bmod p\) since \(u\equiv u'\equiv v\bmod p\) and \(p\equiv3\bmod4\). In a nonzero word \(\mathcal R^d(\mathcal R-1)^e\) the exponents on the three pairs are \(d,e,-(d+e)\). At least two pairs are active modulo \(\ell\), so the four-/six-rational-branch cyclic bound in the linked theorem gives \(L\) choices of the target rational \(z\), and its exact \((s,N)\) fibre costs \(L\). If a site is infinity, the degree-one polynomial \(\mathfrak P(0,z)\) is understood as a homogeneous quadratic with a simple zero there; the divisor computation is unchanged. In each old bin the full normalized independent-product upper is \(L A_i^2 B_i/(A_iB_i)=L A_i\); attaching the \(O(1)\) actual prime names costs at most \(Q\log Q\,L\sum A_i=o(W_0)\). The finite union over words is harmless and no conditioned graph has been substituted in the characteristic-zero arithmetic step.

Take \(\epsilon\) smaller than \(\rho/4\) and, say, \(1/32\). Every loss above is power-small; in particular the same joint character upper relative to \(W_0\), with a possibly smaller fixed power saving, holds **after** the privacy and global-relation exclusions by bounding the removed weighted absolute mass. In the retained distribution the old place still has exact \(v_p(\mathcal R-1)=v_p r+v_p t-2h\ge2\): no old variable or residue condition has changed. So \(\mathcal R\in\mathbb Q_p^{\times\ell}\), the two words are globally independent, and \(\mathcal R,\mathcal R-1\) are native units at the marked \(q\). On a fixed progression supporting any fixed-order multiplicative character, finite Fourier inversion gives the full joint uniform law of those character bins with a power-small aggregate error; even one chosen pair of bins may vary with \(q\). This is actual phase dispersion, not a positive lower on a prescribed signed phase.

Total retained marked mass with \(q\log q\) is \(\gg W_0\); after forgetting \(q\) it certifies \(\gg W_0/(Q\log Q)\), i.e. only \(n^{4+\delta-c-\beta-o(1)}\) at these parameters. There is no fifth-power claim for the unmarked sixteen-root statistic or deduction for the original scalar upper. The same-stock comparison here is precisely the marked measure, with the fixed physical cell denominator and no per-prime renormalization.

Run `python -B experiments/check_support_named_depth_fresh_joint_chars.py` (Python 3 and SymPy) for independent native private-place and Gram checks, including \(a=b\) and \(a=-b\), and true sixteen-root examples with the exact old valuation, joint rational independence, and same fresh simultaneous shifts. Finite tests do not certify asymptotic excess.
