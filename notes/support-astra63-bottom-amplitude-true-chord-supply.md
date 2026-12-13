# Bottom scalar amplitude forces genuine chord frequencies

**Unconditional identities and conditional structure bounds.** For the bottom possible amplitude of a super-fifth eighth moment, a subpower fraction of the original squared four-root spectrum is carried by actual nonzero cubic chords. Two complementary tools control structured descriptions of those chords. Neither tool supplies the required description on an arbitrary input, and the unrestricted fifth-power bound remains open.

## 1. Actual chord frequencies, without an auxiliary modulus

Work on a monotone dyadic shell for the fixed integral cubic \(f\), with \(n\) actual distinct scores \(S=f(A)\) of polynomial height. Put
\[
 F(\theta)=\sum_{s\in S} e(s\theta),\quad
 T_j=\int_{\mathbb T}|F|^j,\quad T=T_8,\quad
 G=|F|^4=\sum_v C_4(v)e(v\theta),\quad
 r(v)=|\{(s,t)\in S^2:s-t=v\}|.
\]
Thus \(C_4(v)\ge0\), \(T=\sum_v C_4(v)^2\), \(C_4(0)=T_4\), \(r(0)=n\), and \(r(v)\le L=n^{o(1)}\) for nonzero \(v\). The last assertion follows from \(f(x)-f(y)=(x-y)H(x,y)\): choose the nonzero divisor \(x-y\) of \(v\), then solve a nonconstant quadratic for the remaining endpoint. In particular \(T_4\le L n^2\). Constants and \(L\) can change below.

For the actual root phase vector \(\Phi(\theta)=(e(s\theta))_{s\in S}\), form the positive matrix \(M=\int G(\theta)\Phi(\theta)\Phi(\theta)^*\,d\theta\). Its constant unit vector \(e_0=n^{-1/2}(1,\ldots,1)\) satisfies \(\langle M e_0,e_0\rangle=T_6/n\). Since the Frobenius norm bounds this squared Rayleigh quotient,
\[
 \sum_{v\ne0} r(v)C_4(v)^2
 =\operatorname{tr}(M^2)-n T_4^2
 \ \ge\ T_6^2/n^2-nT_4^2.                                      \tag{1}
\]
This uses the same original \(C_4\), not the Fourier transform of an amplitude-truncated wave. If an actual band \(|F|\asymp V\) carries at least \(T/L\), then \(T_6\ge T/(L V^2)\). If also \(T\ge n^{5+\delta}\) and \(V^4\le L T/n^2\), (1) implies
\[
                \sum_{v\in (S-S)\setminus\{0\}} C_4(v)^2
                                \ \ge\ T/L.                    \tag{2}
\]
Indeed \(nT_4^2\le L n^5\) and \(r(v)\le L\) off zero. At general higher \(V\), the guaranteed relative weight from (1) before subtracting \(Ln^5\) is only \(T/(L n^2V^4)\). Formula (2) does not bound the selected stock: its two actual four-root differences agree with the same represented score chord, which can be any nonzero chord.

One optional angular consequence retains this real stock with a smaller rational denominator. Center the convolution \(J=G*|F|^2-nT_4\), so that its nonzero coefficients are \(b(v)=r(v)C_4(v)\). Then \(\int J^2\ge T/L\) under (2), \(\sum_v b(v)\le T_6\le (T_4T)^{1/2}\), and each physical interval of length \(R\) has \(b\)-mass at most \(L n^3(1+R/M^2)\), by the [three-fixed-root block bound](support-astra63-absolute-frequency-blocks-and-broad-rational-cells.md). Thus for a typical \(q\asymp Q\) and a nonnegative mass-one kernel \(\nu_R\) of Fourier width \(O(R)\), the \(q\)-comb of \(\nu_R*(J(\theta)J(\theta+d))\) differs from its true integral by at most \(L n^3 T_6(1+R/M^2)/Q\), uniformly in the centre and \(d\). Expand the correlation, use the absolute Fourier coefficient majorant \(\sum_v b(v)b(v+k)\), and average the nonzero actual \(k\)'s over the primes dividing \(k\). For \(M=n^{2+o(1)}, T=n^{5+\delta+o(1)}\), one may take \(Q=n^{3/2-\delta/2+\epsilon}\) and \(R\asymp Q^2\) for small fixed \(\epsilon>0\); the error is then power-smaller than \(T\). An unsmoothed exact grid with \(Q\ge n^{2+\epsilon}\) also works by the total coefficient mass \(T_6^2\le T_4T\). A high centered \(J\) is not asserted to be a high original \(F\).

## 2. A dense common bundle on true chords lifts to a true low-fold root set

The following lemma uses only the difference multiplicity of \(S\), not the cubic equation. Let \(K\) be a finite symmetric set containing zero, \(|K|=h\ge n/L\), with \(|jK|\le hL\) for each fixed \(j\), and put \(g=n^2/h\). If at least \(n^2/L\) ordered actual pairs of \(S\) have difference in \(Z+K\), where \(|Z|\le gL\), then there is a true subset \(S'\subset S\) with \(|S'|\ge n/L\) such that every fixed fold of \(S'\) has size at most \(n^2L\). No disjointness of the translates, properness, or actual subgroup quotient is assumed.

Choose a maximal \(2K\)-separated set of representatives \(B\subset S\), and assign each point of \(S\) to a covered cell inside \(b+2K\). The packets \(b+K\) for distinct representatives are disjoint. Thus any translate of fixed \(jK\) contains at most \(|(j+1)K|/|K|\le L\) representatives. If \(m_b\) is the cell size, then
\[
 \sum_b m_b^2\le n+\sum_{v\in 4K\setminus\{0\}} r(v)\le hL .
\]
After dyadic pigeonholing the two endpoint cell sizes, retain \(n^2/L\) passing pairs, between classes \(B_1,B_2\) with respective cell sizes \(\asymp m_1,m_2\). Both classes carry at least \(n/L\) actual roots. In particular \(m_i\le hL/n\) and \(|B_i|\ge g/L\). Put a bipartite edge whenever some passing pair joins the cells. The resulting graph has density at least \(1/L\), and every edge difference lies in \(Z+5K\). A single representative has at most \(|Z|L\) neighbours, by the packing estimate. Thus also \(|B_i|\le gL\).

Here is the path argument including the loss on labels. Let \(\rho\) be the graph density, and call a pair from \(B_1\) bad if they have fewer than \(\rho^3|B_2|/128\) common neighbours. Averaging the number of bad pairs in a neighbourhood \(N(y)\), \(y\in B_2\), gives at most \(\rho^3|B_1|^2/128\). At least \(\rho |B_2|/2\) columns have \(|N(y)|\ge \rho |B_1|/2\); hence one such column has at most \(|N(y)|^2/16\) ordered bad pairs. Delete its vertices with more than \(|N(y)|/4\) bad partners. The remaining \(B'\) has size at least \(g/L\). Any two points of \(B'\) have at least \(|N(y)|/2\) intermediate vertices that are not bad with either; the two choices of common neighbour then give at least \(g^3/L\) length-four paths between the endpoints.

Label each oriented edge from \(B_1\) to \(B_2\) by one \(z\in Z\) within \(5K\) of its difference (reverse its sign on traversal in the opposite direction). Starting at a fixed representative, any ordered sequence of four labels allows at most \(L^3\) paths to a prescribed endpoint, by the packing bound at each intermediate step. Every endpoint difference in \(B'-B'\) therefore has \(\ge g^3/L\) different ordered label quadruples whose alternating sum differs from it by an element of \(20K\). One label quadruple cannot account for two members of a \(40K\)-separated set. Since there are at most \(|Z|^4\le g^4 L\) label quadruples, \(B'-B'\) is covered by \(\le gL\) translates of \(40K\).

The actual thick host \(Y=B'+2K\) contains the original assigned cells of \(B'\), and therefore contains \(S'\) of size \(\ge n/L\). By disjoint \(b+K\) packets its size is at least \(gh/L\); by the cover just proved,
\[
                  |Y-Y|\le gL\,|44K|\le ghL .
\]
It follows from Plünnecke that every fixed fold of \(Y\), hence of \(S'\), has size at most \(n^2L\). An immediate variant covers a family of \(gL\) charts \(K_j\) of comparable \(h\) and \(|2K_j|\le hL\) whenever a central \(K\) has \(|K\cap K_j|\ge h/L\) for every participating chart: apply Ruzsa covering to \(K_j+(K\cap K_j)\) to cover each \(K_j\) by at most \(L\) translates of \(2K\) before applying the lemma.

## 3. Many almost-disjoint centred directions cannot pay the chord supply

Here the charts themselves are centred. Suppose \(K_1,\ldots,K_g\) are symmetric and contain zero, \(|2K_i|\le hL\), \(n^{3/2+\epsilon}\le h\le n^{2-\epsilon}\), and \(g\le L n^2/h\). Suppose at least \(n^2/L\) true ordered nonzero chord occurrences are captured, allowing addition over different charts. Write
\[
 E_{ij}=|\{(s,t)\in S^2:s\ne t,\ s-t\in 4K_i\cap4K_j\}|.
\]
If all \(E_{ij}\) with \(i\ne j\) are \(\le L\), these hypotheses are impossible. There is also a quantitative overlap conclusion below.

For a root \(s\) its chart-degree is \(|S\cap(s+K_i)|\). Dyadically select some common \(m\) so that the counts from degrees in \([m,2m]\) across the charts still sum to at least \(n^2/L\). Thus \(m\ge n/(gL)\) and \(m^2\le hL\), the latter from the bounded difference multiplicities within one degree neighbourhood. In each chart choose maximal \(2K_i\)-separated representatives of those qualifying roots, and let \(A_i\) be the actual \(S\)-roots in the union of their \(2K_i\) neighbourhoods. This contains every qualifying root. Each representative's \(K_i\)-neighbourhood contains at least \(m\) actual roots and these neighbourhoods are disjoint for the chosen representatives. The covering uses at most \(|A_i|/m\), and at most \(n/m\), buckets. In particular \(A_*=\sum_i|A_i|\ge n^2/(mL)\).

If \(E_{ij}\le L\), an \(i\)-bucket intersects a \(j\)-bucket in at most \(L\) actual roots: all their nonzero ordered differences lie in the actual intersection ledger. Thus \(|A_i\cap A_j|\le (Ln/m^2)|A_i|\). Cauchy across roots now gives
\[
 A_*^2/n\le A_*+\sum_{i\ne j}|A_i\cap A_j|
                   \le (1+Lgn/m^2)A_* .
\]
The lower bound for \(A_*\) implies \(m/L\le m^2/n+Lg\). Since \(m^2\le hL\) and \(h\le n^{2-\epsilon}\), the quadratic term is negligible here. This yields \(m\le Lg\), contradicting \(m\ge n/(gL)\) since \(g^2\le L n^{1-2\epsilon}\).

More quantitatively, put \(u_{ij}=|A_i\cap A_j|\). Assign each of these roots to a pair of covering buckets. Cauchy over the at most \((n/m)^2\) bucket pairs gives \(E_{ij}\ge (m/n)^2u_{ij}^2-u_{ij}\). Since \(A_*\gg n\), one has \(\sum_{i\ne j}u_{ij}\ge n^3/(Lm^2)\) by Cauchy across roots. The square term in the sum of the preceding bounds dominates the subtraction because \(g^2\le n^{1-\epsilon}\) for large \(n\). Consequently some two charts satisfy
\[
              E_{ij}\ \ge\ n^4/(L m^2 g^4).
\]
This is at least \(n^2/(Lg^3)\) when \(h\asymp_L n^2/g\), and it is at least \(n^2/(Lg^2)\) at the balanced level \(m\asymp_L n/g\). It forces genuine overlap of the actual chord ledgers, not necessarily a near-full overlap of their entire chart volumes. It is not a general decomposition theorem for the original \(S-S\).

## 4. Exact quotient fibres cannot be scattered over low-multiplicity labels

Let \(\pi\) be an additive quotient on \(S\) (enough to respect the actual scalar triple equalities), write \(S_i=\{s\in S:\pi(s)=i\}\), \(m_i=|S_i|\), and let \(R_3\) be the maximum number of ordered representations of any quotient sum as a sum of three labels in \(\pi(S)\). No structural hypothesis on the individual fibres is necessary. Then
\[
           \frac{T_6^2}{T_8}
                 \ \ll R_3^2\left(\frac{n^6}{T_8}
                                         + L\sum_i m_i^2\right).       \tag{3}
\]
To see this, let \(U=\sum_i|F_{S_i}|^2\) and \(V_0=U-n\). For an ordered triple of labels \(\mathbf i\), write \(r_{\mathbf i}(s)\) for the representation count of an actual scalar total using those three fibres. In each actual scalar total the contributing label tuples have the same quotient sum; Cauchy at this total gives
\[
 T_6
   \le R_3 \sum_{\mathbf i}\sum_s r_{\mathbf i}(s)^2
   =R_3\int U^3.
\]
Every selected matched-label solution counted by \(\int U^4\) is an original eighth-order solution, so \(0\le\int U^4\le T_8\). The nonzero coefficient of \(V_0\) at \(v\) is \(\sum_i r_{S_i-S_i}(v)\), bounded by the actual total \(r(v)\le L\). Its zero coefficient vanishes. Hence \(\int |V_0|^2\le L\sum_i m_i^2\). Also
\(\int |V_0|^4\le 8(\int U^4+n^4)\le16T_8\), since \(T_8\ge n^4\). It follows that
\[
 \int U^3\ll n^3+\int |V_0|^3
   \ll n^3+\sqrt{T_8L\sum_i m_i^2},
\]
proving (3). In particular, bottom saturation \(T_6^2\ge n^2T_8/L\) with \(T_8\ge n^{5+\delta}\) and \(R_3\le L\) forces \(\max_i m_i\ge n/L\). Balanced \(g\) fibres pay a factor \(g\) on the second term unless \(R_3\) is at least about \(\sqrt g\). Rounded real bins whose carries have not been audited are not a quotient for the first inequality.

## 5. What is still needed

The bottom-band supply (2) is unconditional on the stated amplitude, but it does not supply an approximate-group decomposition of its chord frequencies. If a dyadic stock has \(C_4(v)\asymp n^w\) on actual chords and contributes \(n^{5+\delta-o(1)}\), its lower bound for a \(k\)-th **representation** moment of the chord difference set has exponent only \(5+\delta+(k-2)w\). For fixed \(w<2\) it eventually falls below the \(n^{2k-o(1)}\) diagonal. In particular a structure theorem requiring arbitrarily large \(k\) with energy above that diagonal cannot be invoked here. The remaining job is either a small-order structural donor that genuinely pays this diagonal, or a direct bound for the same-chord double representation in (2). No finite test is used in place of the arguments above.