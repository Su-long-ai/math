# Two complete estimates on the actual B09 port, and its exact crossed denominator

This works with the genuine [B09 one-port quotient](support-native-literal-single-port-jacobi.md) without fixing the raw scores. The numerator at *every* nontrivial Mellin character has full-plane norm \(O(p)\). The literal denominator at *every* nonzero additive character also has norm \(O(p)\), by a separate bidegree-two Fourier incidence. These are estimates on the original ingredients with useful gauges and menus, **not an estimate on the quotient obtained by multiplying these operator norms**.

Let \(f(X)=X^3+\kappa X\), \(p>3\), and write \(R_2(g,h)=g^2+gh+h^2+\kappa\). For the physical source \((x,y)\), target \((a,b)\), put
\[
 e=x-y,\quad q=a-b,\quad G=f(x)-f(y),\quad D=f(a)-f(b),\quad
 c(i,j)=(f(i)-f(j))/(i-j)^2 .
\]
Write \(c_S=c(x,y),c_T=c(a,b)\). On the oriented nonzero chart the first original port is
\[
 \theta={e\over G}
       {\, (f(a)-f(x)) [R_2(a,b)-q c_S]\over B},\qquad
 B=(a-x)R_2(b,y)-(b-y)R_2(a,x).
\]
The genuine second gauge replaces the first vertical factor by \(f(b)-f(y)\), up to the known row/column gauges. No replacement of \(B\) by a bare four-root resultant is made.

## 1. The actual numerator is a two-coordinate kernel

We have \(R_2(a,b)-q c_S=q(c_T-c_S)\). For any two nontrivial multiplicative characters, the ungauged numerator test
\[
 \rho_1(f(a)-f(x))\,\rho_2(c_T-c_S)
\]
is compression of the tensor product of two ordinary multiplicative-difference convolutions, each with norm \(\sqrt p\) by a one-dimensional Gauss sum. Source labels are the pair \((f(x),c_S)\), target labels \((f(a),c_T)\). **The full two-coordinate map has bounded multiplicity:** given \(f(x)\) there are at most three roots \(x\) in the field, and \(R_2(x,y)=c_S(x-y)\) is a monic quadratic in \(y\). Analogously for the target, and for the second gauge using \(f(y),f(b)\) instead. Thus even on unrestricted genuine residue pairs the operator norm is at most \(6p\); on a \(p\)-score-injective support the constant can be improved. This uses both coordinates on the same true source and target. The missing factor \(q e/G\) is separable at any Mellin character. Taking \(\rho_1=\rho_2\) gives the original numerator's Mellin estimate. More generally the additive character of the *ungauged* product of the two displayed differences is the two-dimensional chirp \(\psi(\lambda uv)\) of norm \(p\) for \(\lambda\ne0\), with the same bounded fold. Moving a numerical factor \(q\) into an additive frequency is not a separable gauge and is not asserted here.

## 2. The genuine denominator at all additive frequencies

Set \(s=(x+y)/2,\ t=(a+b)/2\). Expanding exactly, over either the integers with cleared halves or \(\mathbf F_p\), gives
\[
 \boxed{\,B=e(xy-\kappa)-q(ab-\kappa)+2(s+t)(qs-et)\,}
       =(D-G)+2(s-t)\{e(2s+t)+q(s+2t)\}.                                \tag{1}
\]
Thus at a fixed nonzero additive frequency \(\lambda\) the first two terms in the boxed expression are row and column unitary gauges. Take normalized gap Fourier transform in \(e,q\) of the remaining kernel. At output \((s,\xi)\), input \((t,\eta)\), its entry is exactly
\[
 p\,1_{\xi=-2\lambda t(s+t)}\,1_{\eta=-2\lambda s(s+t)} .
\]
For each \((s,\xi)\) a true monic-up-to-unit quadratic determines \(t\) up to two choices, and then \(\eta\) is fixed. The same argument in the other direction gives at most two entries per column. Consequently the full original ordered-pair operator obeys
\[
 \|\big(\psi(\lambda B(x,y;a,b))\big)_{(x,y),(a,b)}\|_{\rm op}\le 2p. \tag{2}
\]
No assumptions on equal scores, common gaps or special \(\kappa\) were needed. The same conclusion holds with \(B\) replaced by \(B+g(x,y)+h(a,b)\) for any source and target functions, even nonlinear functions of their actual scores or moment labels.

On the original weighted \(p,t_{\rm old}\) Cartesian lift the right side of (2) acquires the factor \(\sqrt{B_SB_T}\), where \(B_S,B_T\) now denote the largest total weights per actual *oriented* raw pair; the exact nonzero complementary score still pays a divisor multiplicity. On the same chart the numerator folding above is identical up to bounded residue multiplicities. In particular by additive Parseval in the scalar denominator, any later phase or mask supported where \(B+g_i+h_j\) is in at most \(L\) supplied values per physical source has norm at most
\[
 \sqrt{L\{W_S W_T/p+4p^2B_SB_T\}} .
\]
This includes an arbitrary bounded multiplier such as the full old signed expression **there**, because the resulting absolute matrix is dominated by the positive menu matrix; Cauchy over the at most \(L\) values and then complete additive Parseval give this bound on any nonnegative test vector. No assertion is made that the original problem supplies such a short menu.

## 3. Crossed pairing, and the actual missing joint test

Where the two cross gaps are nonzero there is also the exact identity
\[
 B=(a-x)(b-y)\big(c(b,y)-c(a,x)\big).
\]
The full first port hence equals
\[
 {eq\over G}\,{a-x\over b-y}\,c(a,x)\,
                  {c(a,b)-c(x,y)\over c(b,y)-c(a,x)} .
\]
The denominator compares two *crossed* chords on the same four roots. The numerator reads the source chord and target chord instead. This is not a free choice of a new independent target, nor a proof that the old polarization admits swapping the two independent right leaves. It explains precisely why the tensor numerator estimate cannot simply be multiplied by a denominator estimate. In particular (2) does not imply a \(2p\) bound for arbitrary multiplicative characters of \(B\), still less for \(\rho(\theta)\). Separate old-positive-to-signed transfer is also required for the main theorem.

[Regression](../experiments/check_support_actual_port_numerator_and_denominator.js) tests the two genuine denominator identities on 389,247 actual ordered quartets, the live crossed and numerator identities on 242,146 of them, and 222,912 frequency checks on all 144 bidegree runs. The observed largest row or column degree was two, in agreement with the proof.
