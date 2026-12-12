# Conservative same-parameter scattering on the true native marked records

**Proved for every fixed cubic in the old prime window.** The scatter variable is common to every original ordered octet in the chosen marked roster. It produces actual additive phases of genuinely score-conserving rational deformations. It does **not** bound the isolated old central coefficient or the unrestricted moment and does not silently replace the original alphabet. The first argument below gives a simpler integer translational scatter; the rest preserves the real equal-score relation of the deformed endpoints exactly.

Throughout use the depressed integral \(g(x)=x^3+b x\), a true level \(z\) with the same old matched binary residues \(t,s\), both smooth and nonzero, and the old proper, transverse original records \((P,Y)\). Let \(r_{z,t}\) be the genuine vertex roster size, \(W_p=\sum_{z,t}r_{z,t}^2\gg T_8/p\), and \(\mu=M^{o(1)}B^2\) the existing residue-tuple lift cap, \(B\le n^{o(1)}\max(1,n/P)\) with the old small fixed slack. Reading an actual raw dyad in prescribed residues costs \(B^2\) and the opposing exact score at the true \(z\) costs only a binary divisor bound; this remains the lift convention. There are at most \(n^4\) genuine source occurrences over the cells. Any removed masks below are on these same actual records. Arbitrary old complex weights of modulus at most one may be included, provided they do not depend on the new common scatter parameter.

## 1. Common integer translational scatter, without conserving the deformed total

Put \(A_P(Y)=\sum P_iY_i^2,\ B_P(Y)=\sum P_i^2Y_i\). The pair \((A_P,B_P)\) has \(O(1)\) targets in each simultaneous residue fibre, after fixed unary source gates. To see this, if a common curve for prescribed outputs meets infinity, the nonzero quadratic poles of \(A_P\) on either factor force a corner with equal pole order on both. The nonzero linear poles of \(B_P\) at that corner require
\[
 (P_1+\rho^2P_2)(P_3^2+\sigma P_4^2)^2
     +(P_3+\sigma^2P_4)(P_1^2+\rho P_2^2)^2=0.
\]
Exclude this at all nine corners, as well as the zero leading coefficients. These are nonzero bounded-degree fixed polynomials (evaluate each at \(P_1=P_3=1,\ P_2=P_4=0\)); take their cyclotomic products for prime-independent integer gates. A positive-dimensional affine curve cannot avoid infinity in its projective closure, and Bézout now gives the bound.

For a single shared \(h\bmod p\), the actual integer correction is
\[
    \sum_i[g(Y_i+hP_i)-g(Y_i)-g(hP_i)]
                              =3h A_P(Y)+3h^2 B_P(Y).
\]
For arbitrary fixed true weights, the complete quadratic Gauss sum gives for each source an average squared row sum
\(O((\mu+r_{z,t}/\sqrt p)\sum_Y |w_{P,Y}|^2)\): equal simultaneous residues cost \(O(\mu)\), and every other complete character sum is zero or \(O(\sqrt p)\). Across all sources use Cauchy with weights \(r_{z,t}\). Therefore for the signed original-record sum \(F_h\) after this modulation,
\[
          \mathbb E_h|F_h|^2
              \ll W_p^2\left(\frac{\mu n^4}{W_p}+p^{-1/2}\right).             \tag{1}
\]
The same shared \(h\) is used throughout, not an independent random frequency for each source. The first ratio is power-small in the full existing native window when \(T_8\ge n^{5+\delta}\). The remaining sections give a genuinely conserving replacement of this translation.

## 2. Exact real conservation with a common parameter

Let \(D=Y-P\), and write the real cubic along the secant as
\[
       \phi(u)=\sum_i g(P_i+uD_i)=z+A u(u-1)(u-r).
\]
Here \(A=\sum D_i^3\ne0\), and the genuine third parameter \(r\) reduces to a finite residue distinct from 0 and 1. Write the corresponding first binary polynomial as \(\phi_1(u)=\phi_1(0)+A_1u^3+3B_1u^2+C_1u\). Put \(\kappa=A_1(1+r)+3B_1\). Use
\[
       h=\frac{r}{1-r}+\frac{j}{N},\quad N=1+p^H,\qquad
       u=\frac{r+(r-1)h}{1+h+h^2},\qquad v=1+hu .
\]
One directly has \(\phi(u)=\phi(v)\) over \(\mathbb Q\), by substituting \(v=1+hu\) into
\(u^2+uv+v^2-(1+r)(u+v)+r=0\) and taking the nontrivial solution. At \(j=0\), \(u=0,\ v=1\). Thus each transformed pair of quartets is a genuine same-score pair; for \(0\le j<p\) and a sufficiently large fixed \(H\), the physical coordinates, scores and each fixed old real Fourier phase are uniformly close to those of the unchanged original record. Indeed \(r,r/(1-r)\) have polynomial height, the real denominator \(1+h+h^2\ge3/4\), and \(|j/N|\le p^{1-H}\). Quantitative errors can be made \(n^{-C_0}\) for any prescribed fixed \(C_0\), at polynomial heights per record.

Use as the new genuine lag \(E_j=\phi_1(v)-\phi_1(u)\). Away from its modular poles, \(N\equiv1\bmod p\). In the **same** original matched cells \(A_1+3B_1+C_1=0\bmod p\); using the equal-total conic relation gives
\[
         E_j\equiv \kappa (v-u)(v+u-1)
            =\kappa\frac{(h+1)\,U(h)\,[D_0(h)+(h-1)U(h)]}{D_0(h)^2}
                    \pmod p,
\]
where \(U(h)=r+(r-1)h,\ D_0(h)=1+h+h^2\). The actual ordinary real phase is \(e(\theta E_j)\). The modulation is the additive character of its rational lag reduced modulo \(p\), not the small real number \(E_j/p\) evaluated without reducing denominators. Individual modular poles omit at most two \(j\)'s per record; the deformation over the reals exists even there. These are still weights/readouts of the same native original records; the new rational roots need not lie in the original alphabet or preserve its old binary residue match.

## 3. Price the zero modulation and the finite pole exceptions

Omit \(h_0=r/(1-r)\) equal modulo \(p\) to a root of \(D_0\); this is a fixed finite set of ordinary source-only parameters \(r\), hence power-small by the native source-only row receiver. The other issue is \(\kappa=0\); we now price it on the same roster at all good primes.

On each reduced binary cubic for the source's dyad write
\[
  B_i(Y)=\sum_{j\ {\rm in\ dyad}\ i}P_j(Y_j-P_j)^2,\quad
  C_i(Y)=\sum_{j\ {\rm in\ dyad}\ i}(3P_j^2+b)(Y_j-P_j).
\]
Conservation of the two original modular binary scores and of the total row gives that \(\kappa=0\) implies \(C_1B_2-B_1C_2=0\), including \(r=-1\): the two equations are \(-3r B_i-(1+r)C_i=0\). Remove the bounded basepoints \(B_i=C_i=0\) in either dyad, which costs \(O(\mu)\) true targets per source by the literal lifts. The remaining row equates the two rational functions \(C_i/B_i\). Each is nonconstant: it is nonzero as a function yet has simple zeros at all three infinity points, after the fixed nonzero pole-coefficient gates of §1. Thus a shared curve of two sources, on the part where neither row is a basepoint, has both projections nonconstant and onto the raw projective cubics.

### Single-sided contacts, and the all-corners alternative

If a common branch reaches infinity on just one side, the other side is a finite zero of \(C_i/B_i\). It is on the source's binary tangent \(C_i=0\), regardless of possible cancellation. There are at most three such finite choices for a **given** source. For a prospective source, its same-side dyad with tangent through that fixed finite point lies on a quadratic polar intersected with its smooth binary cubic, so has \(O(1)\) possibilities. The polar is nonzero on the cubic: if the finite tangent contact is \(R\), its polynomial on the true residue \(t\) is
\[
  3R_1 P_1^2+3R_2P_2^2+2b(P_1+P_2)+b(R_1+R_2)-3t;
\]
it cannot be the zero polynomial (if all terms vanish, \(R=0,b=0\) leaves \(-3t\)). If the common curve also has a corner, the corner tag fixes one bounded-degree rational reading in the other dyad, giving \(O(1)\) possibilities there as well. If it has no corners, surjectivity supplies single-sided contacts from **both** factors, already enough. If there are no single-sided contacts, the corner graph covers all three vertices each side and has a matching of size two, as in [the two-corner receiver](support-astra63-all-primes-corner-matching-owner-rows.md).

### Lock two nonpure corner tags by their common poles

At an infinity point of ratio \(\rho=-a,\ a^3=1\), the leading coefficient of \(C/B\) after removing a reciprocal pole coordinate equals
\[
        U_a(x,y)=\frac{3(x^2-a y^2)+b(1-a)}{x+a^2y}
                =3v+\frac{b(1-a)}w,\qquad
               w=x+a^2y,\quad v=x-a^2y .
\]
At a corner, both side pole orders agree, and two sources sharing the branch must share their ratio of these leading coefficients. Thus two disjoint corners give a diagonal invertible scaling between the planes of the two \(U\)-readings on the respective binary cubics.

For \(b=0\) the readings are two independent linear forms, and the two-tag affine-curve argument applies directly. For \(b\ne0\), \(U_1=3v\) has simple poles precisely at the raw three-point infinity divisor. For \(a\ne1\) use
\[
            w^3+3wv^2+2b(1+a)w+2b(1-a)v=4t.
\]
At the distinguished infinity with \(w\) leading zero, \(w\sim-2b(1-a)/(3v)\) and \(U_a\sim3v/2\); at the other two infinity points both \(w,v\) have simple poles and \(U_a\sim3v\). This reading has one additional finite simple pole: \(F_a\) given by \(w=0,\ v=2t/[b(1-a)]\), the simplicity following from the nonzero \(v\)-derivative there. For different \(a\ne1\) these finite poles are distinct because the two \(w=0\) lines meet only at the origin. Consequently for any two distinct \(a,a'\) the common pole support of \((U_a,U_{a'})\) is exactly \(D_\infty\). The pair map to its curve in \(\mathbb P^1\times\mathbb P^1\) is birational: choose a reading with an extra finite pole \(F_a\). The image \((\infty,U_{a'}(F_a))\) has that unique preimage and its local multiplicity to the normalization is one, since \(1/U_a\) has a simple zero. A finite morphism of projective nonsingular curves with such a fibre has degree one.

If the two weighted image curves after diagonal scaling do not agree, there are boundedly many intersections by bounded degrees. If they agree, normalization gives an isomorphism of the raw cubics preserving the **common pole divisor** of the two coordinates, exactly \(D_\infty\). Its complete degree-three linear system is the plane embedding, so the isomorphism is affine in raw coordinates. The quadratic and leading cubic comparisons from the two-corner receiver make it monomial with cube-root ratio. This violates the original source gate, provided its two-reading points have unique geometric preimages. This last condition is a permissible fixed unary gate: in characteristic zero, for each smooth nonzero binary score \(t\), ambiguity on the normalization has only finitely many preimages, so the algebraic incidence of ambiguous affine points over \(t\) has dimension at most one. Write the two rational-reading equalities with cleared denominators, auxiliary inverses for the smooth score, pole and distinct-preimage exclusions, and eliminate the second point. A nonzero polynomial in the true source pair belongs to that elimination ideal over the fixed cyclotomic field. Clearing its certificate denominators and taking a norm gives a fixed nonzero integer gate valid after reduction outside finitely many primes. Only the fixed three pairs of infinity labels are involved. At the surviving source the induced raw isomorphism really sends its right dyad to its left, by this uniqueness gate.

Thus each source in this zero-modulation row has only \(O(1)\) reduced source partners sharing a curve on the nonbase part. All other common residue fibres are bounded by Bézout. Charging actual lifts and summing source codegrees gives \(O(n^4+LBn^2\sqrt{W_p})=o(W_p)\) by a fixed power exactly as for the one-return row; basepoints themselves cost \(O(\mu n^4)\), also power-small relative to \(W_p\).

## 4. Complete rational character sums on the original records

On what remains, \(\kappa\ne0\) and the two poles of the rational phase as a function of the **same** \(j\) are the two distinct roots of \(D_0\) translated by \(-h_0\), \(h_0=r/(1-r)\), both of order two. Indeed at each root \(h\) of \(D_0\), the numerator is \(\kappa(h^2-1)U(h)^2\ne0\). Two such functions on the same-source row coincide only when \((r,\kappa)\) coincide. Equality must preserve their two-point pole set, and no nonzero translation preserves a two-point set in odd characteristic; equality of \(h_0\) determines \(r\), then the nonzero shape determines \(\kappa\). More strongly, the difference of two distinct functions has some pole of order two: if pole sets differ, use a pole exclusive to one; if equal, their shapes agree only up to the nonzero scalar difference. The additive-character Weil bound (via the [Artin–Schreier conductor criterion of Fouvry–Kowalski–Michel, Lemma 4.6](https://numdam.org/item/10.5802/afst.1671.pdf#page=17) and the Riemann hypothesis over finite fields) is \(O(\sqrt p)\) in the distinct case since a pole of order prime to \(p\) precludes an Artin–Schreier phase. Omitting the at most four poles of a pair does not change the bound.

For each true source and prescribed \(r,\kappa\), the \(\kappa\)-equation on the first dyad is a quadratic with nonzero top \(-3r\) times its pole coefficient, so has \(O(1)\) reduced dyads; then the prescribed \(r\)-row fixes \(O(1)\) reduced opposing dyads by the same nonzero quadratic pole. This makes each true same-function class \(O(\mu)\). The rational complete-sum argument now gives (1) on this surviving genuine stock, with \(e_p(E_j)\) in place of the simple Gauss phase. The varying ordinary real factor \(e(\theta E_j)\), if used, differs from the **same original** weight \(e(\theta E_0)\) by the uniform tiny error from §2. The pruned masks and modular pole exceptions are harmless at the original \(W_p\) scale. Hence for most values of the common \(j\) the conservative actual-lag signal is polynomially small, throughout the original native window.

The same scatter bound holds on any fixed (record-independent) cyclic interval of \(J\) values of \(j\) with \(J\ge p^{1/2+\eta}\), replacing \(p^{-1/2}\) in (1) by \(O(\sqrt p\log(2p)/J)\). Complete the character sum by interval Fourier expansion: the extra linear twist in \(j\) does not affect its non-Artin–Schreier finite pole of order two. The omitted modular poles still cost at most two positions per individual record.

There is no conclusion for the fixed \(j=0\) central winner, where this same family is exactly the original lag. There is also no small common integer alphabet or polynomial-height common denominator for the whole deformed roster: the proof controls each rational record and its real plus modular weights, not an unrestricted integer transfer.

## 5. Two actual binary lag phases on the very same conserving deformation

Let \(\ell_W\) be the original residue lag for a chosen two-slot cut \(W\) of the original four-root vertex, and define \(A_W,B_W,C_W,\kappa_W\) by the same restricted coefficient sums. For any of these cuts the new lag has the exact residue formula
\[
   E_{W,j}\equiv (v-u)[\kappa_W(v+u-1)+\ell_W]
                   =\kappa_W\beta_h(r)+\ell_W\gamma_h(r),
   \qquad \gamma_h(r)=v-u .
\]
Here \(\beta_h\) is the double-pole shape of §2, and \(\gamma_h=(D_0+(h-1)U)/D_0\) has a simple pole at each of the same two translated roots, since \(U\) is nonzero there. Both are weights of true equal-score deformed endpoints, not newly generated modular completions.

The original native cut \(\{1,2\}\) has \(\ell_{12}=0\), and we retained \(\kappa_{12}\ne0\). At least one crossed cut \(\{1,3\}\), \(\{1,4\}\) has \(\ell_\times\ne0\) except for a power-small part of the same stock. Indeed if both crossed residues vanish, then the four individual score differences all vanish modulo \(p\), by the zero total and \(p\ne2\). There are at most \(3^4\) reduced targets of this kind per source, and \(\mu\) literal lifts per reduced target. Partition the remaining stock into two disjoint flags according to which crossed cut is selected.

On either flag let \((a,b')\ne(0,0)\) be **any** Fourier pair modulo \(p\). Its combined rational phase is \(\widetilde\kappa\beta_h+\widetilde\ell\gamma_h\). If \(b'=0\) then \(\widetilde\kappa=a\kappa_{12}\ne0\); otherwise \(\widetilde\ell=b'\ell_\times\ne0\). Thus each phase has both translated poles, of order two or one. Two such functions with different \(r\) have unequal pole sets; with the same \(r\) they coincide only if both coefficients coincide. In all other cases the difference has a finite pole of order one or two (the two shapes have different orders). The Weil estimate is uniform in all nonzero Fourier pairs.

When \(b'=0\) the equal-function fibre is bounded by §4. When \(b'\ne0\) it suffices to fix \(r\) and the old crossed lag \(\ell_\times\). The latter fixes the reduced value of \(g(Y_1)+g(Y_3)\), or \(g(Y_1)+g(Y_4)\), alongside the ordinary \(r\)-row on \(E_t\times E_s\). If this common affine set contains a curve, its closure hits infinity: the \(r\)-row forces a corner and equal pole orders. At that corner let \(q\) be the leading ratio of the second raw polar coordinate to the first. The crossed cubic equation gives \(q^3=-1\) or \(q^3=1\), respectively, while the \(r\)-row gives
\[
                  q^2=-\frac{P_1+\rho^2P_2}{P_3+\sigma^2P_4}.
\]
Thus \((P_1+\rho^2P_2)^3+(P_3+\sigma^2P_4)^3=0\). Exclude these nine nonzero fixed source polynomials by the ordinary unary gate; for example they are all nonzero at \((1,0,1,0)\) outside the excluded characteristic. Bézout then gives only \(O(1)\) reduced target fibres. Literal lifting and Cauchy apply just as in (1), with constants uniform in \((a,b')\). This gives true two-coordinate native phase scattering for every fixed nonzero Fourier pair under the same common preserving \(j\). It does not claim three independent coordinates or simultaneously pointwise bounds at every Fourier pair.

In particular one may average the bounds over \((a,b')\in\mathbb F_p^2\). For any fixed nonnegative original weights bounded by one (normalizing by \(W_p\)), Parseval bounds the \(j\)-averaged squared mass of each residue-cell law of these two genuine deformed lags, summed over the cells of \(\mathbb F_p^2\), by \(O(\mu n^4/W_p+p^{-1/2}+p^{-2})\). A fixed old real phase of either true lag can instead be kept in the weights, with the same small physical error as in §2. This remains a deformed readout on the original ledger, not its central untransformed coefficient.

The [finite GitHub Actions regression](https://github.com/Su-long-ai/math/actions/runs/49010006397/job/150746603408) checks exact real conservation and the single-lag formula on 32 actual proper marked pure/nonpure records plus the old (p=47) signed fixture, nonpure affine-pole locations, and complete rational sums at several primes. These are finite checks only; the asymptotic bound uses the pole classification and Weil estimate.

## 6. Late adaptive readouts and the same prime to any fixed power

There is also a version uniform over **record-adaptive phase directions**, without bounding the same-source fibre of \((r,\kappa,\ell_\times)\). At every original record \(D=(P,Y)\) choose arbitrary \(a_D,b_D\) modulo \(p\), not both zero, independently of the future common \(j\); a genuine rational realization is allowed when the coefficients are \(p\)-integral. Apply the phase \(a_D\beta_h(r)+b_D\gamma_h(r)\), with arbitrary old bounded complex weights. Its pole set always consists of both translated roots, of order two or one. Thus with the same source \(P\), **different** \(r\)-residues always give a non-Artin–Schreier phase difference. Charge all pairs with the **same** \(r\)-residue by absolute weight. If \(m_{P,r}\) is the number of actual marked targets with that reading, then
\[
     \sum_r m_{P,r}^2\le r_{z,t}\max_r m_{P,r}.
\]
The ordinary one-row receiver prices \(\sum_P\max_r m_{P,r}\): choose a single most popular proposed residue separately after each full source. This uses the **upper** bound for arbitrary source-only choices, not a missing supplier for a positively weighted small menu. The same Cauchy step with weights \(r_{z,t}\) therefore gives
\[
  \frac{\mathbb E_j |F_j|^2}{W_p^2}
       \ll \frac{\sum_P\max_r m_{P,r}}{W_p}+p^{-1/2}
       \ll \frac{n^4+L B n^2\sqrt{W_p}}{W_p}+p^{-1/2}.
\]
In addition to applying to arbitrary adaptive Fourier directions of the two-lag vector in §5 (on its stock), this applies directly to the actual separation \(\gamma_h(r)=v-u\) with any record-adaptive unit multiplier, without a \(\kappa\ne0\) hypothesis.

When the two cuts of §5 are present one can even obtain these shape readouts as **exact real rational** combinations of the two genuine deformed lags. Let \(L_{12},L_\times\) denote the full actual old binary integer lags, not just their residues. The same polarization over \(\mathbb Q\) gives \(E_{W,j}=\kappa_W\beta_h+L_W\gamma_h\). Since
\(\Delta=\kappa_{12}L_\times-\kappa_\times L_{12}\) is a \(p\)-unit, exact inversion gives
\[
       \gamma_h=\frac{\kappa_{12}E_{\times,j}-\kappa_\times E_{12,j}}{\Delta},
       \qquad
       \beta_h=\frac{L_\times E_{12,j}-L_{12}E_{\times,j}}{\Delta}.
\]
This does not force the originally chosen \(j=0\) contribution to cancel, even though these normalized coordinates are explicitly read out.

Moreover let \(a\ge2\) be fixed, choose \(H\) larger if needed so \(N\equiv1\bmod p^a\) and the physical small-shift estimates still hold for \(0\le j<p^a\), and let the coefficient pair per record be arbitrary **primitive modulo \(p^a\)** (its reduction is not both zero). Use the same prime with the phase modulo \(p^a\). For two different \(r\bmod p\) the phase difference \(\Phi\) has a finite pole of order one or two upon reduction, so its derivative modulo \(p\) is nonzero as a rational function. Retain the common open set where denominators are units. Writing \(j=j_0+p^{a-1}t\) and summing the last digit annihilates every class with \(\Phi'(j_0)\not\equiv0\bmod p\); the linear Taylor expansion is exact modulo \(p^a\) for \(a\ge2\). The surviving derivative roots number \(O(1)\), so the complete normalized correlation is \(O(1/p)\). For same-\(r\bmod p\) pairs still use the same earlier histogram bound. Thus the displayed global bound applies with \(p^{-1}\) in place of \(p^{-1/2}\), with old original complex weights and the same real conserving deformations.

## 7. Polynomial, pole-free true lag readouts

One can remove the modular pole holes rather than discarding their contribution. At each record put \(d=D_0(h_0)\) and use the normalized actual lag
\[
                         \widetilde E_{W,j}
                               =(D_0(h)/d)^6 E_{W,j}.
\]
It is polynomial of degree at most 12 in the common \(j\), with rational coefficients (and \(p\)-integral, since the exceptional \(d=0\bmod p\) records were pruned). It equals the original lag exactly at \(j=0\), and the small real displacement estimate is unchanged up to fixed polynomial-height factors. For the **pure** cubic it is itself the genuine conserving lag of the two deformed raw quartets scaled by \((D_0(h)/d)^2\); their raw entries are polynomials in \(j\). Each still has the same pure score as its opposite, and a per-record common rational denominator may be cleared without losing that equality. For a nonpure cubic the scaled raw quartets are not claimed to conserve that fixed polynomial; the two unscaled rational quartets are genuine conserving quartets, and the displayed factor is only a normalized measured lag.

For each \(r\) set \(t=(1-r)^{-1}\), \(d=t^2-t+1\),
\[
    D_t(j)=j^2+(2t-1)j+d,\qquad V_t(j)=(t-1)j^2+2d j+t d .
\]
Modulo \(p^a\) we may use \(h=t-1+j\), since \(N\equiv1\bmod p^a\). Apart from \(p\)-unit constants depending on \(t\), the two polynomial shapes span
\[
 D_t^4 V_t\, j(j+t),\qquad D_t^4 V_t\,D_t .
\]
This follows from \(U=-j/t\), \(D_0+(h-1)U=V_t/t\), and the displaced-lag formula of §5. A primitive pair gives a genuine nonconstant polynomial modulo \(p>13\): the two inner quadratics are independent (\(d\ne0\bmod p\)) and the common factor is nonconstant.

For any fixed nonconstant coefficient vector modulo constants, it belongs to these two-dimensional shape spaces for only \(O(1)\) choices of \(t\bmod p\). The minors testing membership are polynomials in \(t\) of bounded degree; some minor must be nonzero as a polynomial, since otherwise the vector would lie in both spaces at \(t=2,3\). Indeed the derivative of any such common representative is divisible by \(D_2^3D_3^3\): each full shape at the given \(t\) is divisible by \(D_t^4\), and subtracting constants does not change derivatives. The two quadratics \(D_2=j^2+3j+3,\ D_3=j^2+5j+7\) are coprime for \(p>3\) (their candidate common root \(j=-2\) is not a root). The divisor degree is 12, while the derivative has degree at most 11; hence the representative would be constant, since \(p>13\). Both shape spaces at \(t=2,3\) are indeed two-dimensional even if a special-prime \(d=0\) there, since the two inner monic quadratics then still differ.

Weil's polynomial bound at \(p\), or the last-digit argument of §6 at \(p^a,\ a\ge2\), now applies to every pair whose phase polynomials differ by a nonconstant modulo \(p\). The exceptional pairs with a common nonconstant coefficient vector involve only \(O(1)\) possible \(r\)'s; charge them by the same source histogram \(\max_r m_{P,r}\). Thus the late adaptive primitive scattering bound of §6 holds for the normalized polynomial shapes, without pole holes for any \(j\). It still does not force a nonzero phase at the truly marked center or permit a universal short common denominator across all actual records.

For these polynomial shapes the noncollision correlation at depth \(p^a\) can more precisely be bounded by \(11p^{-\lceil\lfloor a/2\rfloor/11\rceil}\) for \(a\ge2\). Split \(j=j_0+p^{\lceil a/2\rceil}v\) and sum \(v\bmod p^{\lfloor a/2\rfloor}\); the phase is exactly linear in \(v\). A nonzero difference derivative modulo \(p\) has actual degree \(k\le11\) (a nonzero constant gives no surviving classes). If a degree-\(k\) polynomial whose coefficients are not all divisible by \(p\) vanishes modulo \(p^m\) at \(k+1\) points distinct modulo \(p^{\lceil m/k\rceil}\), Lagrange interpolation would make every polynomial coefficient divisible by \(p\): each interpolation denominator has valuation at most \(k(\lceil m/k\rceil-1)<m\). Thus all stationary roots lie in at most \(k\) such residue classes. This makes the distinct-shape term arbitrarily small by increasing fixed \(a\), but does not erase the same-shape/source histogram term or the distinguished center.


## 8. A uniform integer denominator and actual real Fourier frequencies (pure cubic)

The scale in §7 can be changed so it no longer introduces a different denominator for each original record. Use its **integer** secant coefficients \(A,C\). Put
\[
 K=A-C,\quad Q=A^2-AC+C^2,\quad
 z=j/N,\quad D(z)=1+A(A+C)z+A^2Qz^2,\quad H=C+AQz.
\]
Here \(N=1+p^H\) from the previous sections is a single integer for the whole roster; in the rest of this section write its exponent as \(h_*\) to avoid confusing it with the numerator \(H\). The previous conic slope is now the record-specific \(H/K\), with a **common** \(z\). Indeed \(H^2+HK+K^2=QD(z)\), so the two points on the same affine secant are at
\[
 u=-K^2z/D(z),\qquad v=1-KHz/D(z).
\]
They obey exactly the same unscaled cubic score for every actual rational \(z\). Set \(V=Y-P\) and
\[
 \widehat X(z)=D(z)^2P-D(z)K^2zV,\qquad
 \widehat Y(z)=D(z)^2Y-D(z)KHzV .
\]
These are polynomials in the common \(z\) of degree at most four, with **integer** coefficients, equal to \(P,Y\) at zero. For the pure cubic this same scaling preserves their exact equality of true scores. Thus
\[
 W_X(j)=N^4\widehat X(j/N),\qquad W_Y(j)=N^4\widehat Y(j/N)
\]
are genuine integer quartets at a single shared scale, with \(\sum_i W_{X,i}(j)^3=\sum_i W_{Y,i}(j)^3\). On original polynomial height, for any fixed \(a\) choose fixed \(h_*\) sufficiently larger than \(a\) so that the normalized roots are uniformly power-close to the original roots for all \(0\leq j<p^a\). In particular these deformed roots are positive when the originals are positive; the new integer height is \(O(N^4 M)\). At \(j=0\) the deformation is exactly the common dilation \(x\mapsto N^4x\).

The exact normalized lag for any two-slot cut is
\[
 \widehat E_W(z)
 =D(z)^4 G(z)
       \bigl[L_W D(z)-\kappa_W K A(1+Qz)z\bigr],
 \qquad G(z)=D(z)+K(K-H)z.
\tag{20}
\]
This follows from \(v-u=G(z)/D(z)\), \(u+v-1=-KA(1+Qz)z/D(z)\), and the exact lag polarization in §6. The right side has degree at most 12, in agreement with the integer cube-lag identity on the left. The calculation does not require that the nonconstant phase be selected in advance of seeing the full original record: it can be any primitive pair of coefficients of the bracket, provided it is chosen before the common \(j\). In particular the two exact cuts with unit determinant in §6 yield arbitrary such primitive directions using their actual lag components. When the Fourier coefficients on the cuts are residues \(m_1,m_2\bmod q\), \(q=p^a\), these are ordinary real Fourier frequencies \(m_1/q,m_2/q\) on the actual integer scores \(W^3\): \(N\equiv1\bmod q\) for \(h_*\ge a\), so the factor \(N^{12}\) and \(z=j/N\) reduce to \(1,j\), respectively. A genuine old real phase such as \(e(\theta L_W)\) can simultaneously be carried by \(\theta/N^{12}\) on the same integer cut, with a uniformly power-small error, since \(\widehat E_W(z)\) is power-close to \(L_W\) on these representatives. This is a real Fourier readout on true integer octets, not just a formal symbolic phase at \(p\).

There is a direct same-shape count. All gates above give \(A,K,Q\ne0\bmod p\), so \(D(z)\) has two distinct nonzero roots over \(\overline{\mathbb F}_p\): its discriminant is \(-3A^2K^2\), and its constant term is 1. The quadratics \(D(z)\) and \(KA(1+Qz)z\) are independent (their constants differ), so a primitive coefficient pair gives a nonzero nonconstant polynomial modulo \(p\) in (20), even if the linear factor becomes constant. For \(p>13\), its derivative is nonzero, has degree at most eleven, and is divisible by \(D(z)^3\). If two records give the same nonconstant coefficient vector, this one derivative fixes a finite set containing both roots of every possible \(D\); the normalization \(D(0)=1\) then leaves \(O(1)\) choices of \(D\). From the two coefficients \(s=A(A+C),t=A^2Q\bmod p\) of \(D\), if \(s=0\) then \(r=-1\); otherwise \(t/s^2=(1-r+r^2)/(1+r)^2\), leaving at most two choices of \(r=C/A\bmod p\) for \(p>3\). Thus the old source-only \(r\)-histogram pays all shape coincidences. The same-depth off-shape bound is \(O(p^{-1/2})\) for \(a=1\), and \(11p^{-\lceil\lfloor a/2\rfloor/11\rceil}\) for \(a\ge2\) by the stationary-root interpolation argument in §7. More explicitly, with fixed absolute old weights, on either retained crossed-cut flag,
\[
 \mathbb E_{j\bmod q}\frac{|F_j|^2}{W_p^2}
 \ll \frac{n^4+LBn^2\sqrt{W_p}}{W_p}
    +\begin{cases}p^{-1/2},&a=1,\\
         11p^{-\lceil\lfloor a/2\rfloor/11\rceil},&a\ge2.
      \end{cases}
\]
Here \(W_p\) remains the size of the original marked roster, not an assumed density of new integer points. Both the \(j\)-average and the common lattice are new, but the marked center \(j=0\) is **not** bounded using this average. Also, although the new integer roots lie in \(n\) disjoint short clusters centered at \(N^4x\), each cluster can contain many distinct deformed roots: this does not supply a shared alphabet of \(n^{1+o(1)}\) roots. For nonpure \(x^3+bx\) the unscaled conic still conserves the fixed score; multiplying the roots by \(D^2\) need not do so. The common integer-lattice claim only covers the pure case (or any manually retained exact equal raw-sum substock for the normalized rational roots).


## 9. Actual integer scattering for the nonpure cubic by quadratic transvections

There is a different conservative realization that works for a fixed \(g(x)=x^3+bx\) without multiplying the roots by a record-specific or shared homothety. It is not a small real deformation: the new roots can be signed and do not necessarily stay near the old roots except at the marked center. Its scatter tag is deliberately placed using the original genuine \(r\), not derived from the locations of the old real poles.

On an original proper record put \(d_i=Y_i-P_i,\ A=\sum_i d_i^3,\ L=\sum_i d_i\) and \(x_0=(P_1+Y_1,\ldots,P_4+Y_4,1)\). For \(x=(S_1,\ldots,S_4,t)\) consider
\[
 F(x)=3\sum_i d_i S_i^2+A t^2,\qquad
 X_i=(S_i-td_i)/2,\quad Y_i'=(S_i+td_i)/2 .
\]
Expansion gives
\[
 \sum_i[g(Y_i')-g(X_i)]=\frac{t}{4}\bigl(F(x)+4bL\bigr).
\]
The original \(x_0\) is on \(F=-4bL\). The relevant original roots can first be restricted to the strict monotonicity tail of the fixed polynomial, discarding only a fixed number of roots (these fixed-root octets may also be retained in their old accounting rather than assigned a deformation). Equality of the old scores in that tail and properness mean the \(d_i\) have mixed signs, so \(F\) is indefinite. It is nondegenerate when \(A\ne0\) and \(d_i\ne0\). Meyer’s theorem supplies an integral isotropic vector, and [Cassels’ original bound](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/abs/bounds-for-the-least-solutions-of-homogeneous-quadratic-equations/9C3C57BC5549819DF3DBF5F3BC42DCE8) lets its primitive version \(e_0\) have height \(M^{O(1)}\); see also [Davenport–Heilbronn on Meyer’s rational theorem](https://www.cambridge.org/core/journals/mathematika/article/abs/indefinite-quadratic-forms-in-many-variables/9533360D8FECEC350C45E1DEF8C7FAC8).

Use a good original prime \(p>54\) at which \(A,d_i,S_{0,i}\) are units. Excluding \(d_iS_{0,i}=0\bmod p\) costs \(O(\mu)\) literal targets per original source: \(Y_i\equiv P_i\) or \(-P_i\bmod p\) fixes a target residue in one native two-slot dyad, then the dyad’s old nonzero score fixes \(O(1)\) other residues. Each reduced dyad lifts at most \(B^2\) ways; the complementary true integer two-score is then fixed and nonzero modulo \(p\), so its pair divisor bound applies. The gate on \(A\) is already needed for the earlier \(r\)-receiver. In particular the reduction of \(F\) is nondegenerate.

Let \(\langle\cdot,\cdot\rangle\) be the symmetric bilinear form of \(F\). For an integral isotropic \(e\) and integral \(w\) with \(\langle e,w\rangle=0\) use
\[
 T_{e,w}(z)x=x+4z\bigl(\langle x,e\rangle w-\langle x,w\rangle e\bigr)
                -8z^2 F(w)\langle x,e\rangle e.
\tag{21}
\]
This preserves \(F\) identically: the skew operator in parentheses has square \(-F(w)\langle x,e\rangle e\) and cube zero, and (21) is its degree-two exponential. The formula also preserves reduction modulo 2, so for integer \(z\) the two quartets above consist of actual integers. The same construction for an arbitrary fixed \(f(x)=a x^3+c x^2+d x+e'\) can use the usual fixed affine change \(u=3ax+c\), \(g(u)=u^3+(9ad-3c^2)u\), under which \(g(3ax+c)=27a^2 f(x)+\text{constant}\). Replace \(4z\) in the exponential by \(4|3a|z\) (and its quadratic coefficient accordingly) to preserve the original affine congruence before converting the new \(u\)'s back to integer \(x\)'s. Exclude \(p\mid 6a\); the real Fourier scaling then uses this one fixed factor \(27a^2\), not a new record-dependent cubic.

**The two genuine binary cut lags give independent first derivatives.** Let \(E_I(x)=\sum_{i\in I}[g(Y_i')-g(X_i)]\), for \(I=\{1,2\},\{1,3\}\). On \(x_0^\perp\), the two differentials \(dE_I\) are independent over \(\mathbb F_p\). Indeed, the first four coordinates of \(dE_I\), divided by the corresponding nonzero coordinates of \(dF\), equal \(1/4\) on \(I\) and zero otherwise; a combination of these indicators at the four slots is proportional to \((a+b,a,b,0)\), which can be constant only for \(a=b=0\). Here \(x_0^\perp\) is the tangent space to \(F=F(x_0)\), including if \(F(x_0)=0\bmod p\), because its last coordinate is 1 and the form is nondegenerate.

For any nonzero linear functional \(\lambda\) on this tangent space, choose an \(\mathbb F_p\) null vector \(\bar e\) outside the two hyperplanes \(x_0^\perp,e_0^\perp\) and outside the span of \(x_0\) and its bilinear representative \(\lambda^\#\). There are \(p^4\) null vectors of a nondegenerate five-variable form in odd characteristic (direct quadratic Gauss orthogonality); on each hyperplane the nonzero restricted quadratic has at most \(2p^3\) zeros, and the two-dimensional subspace costs at most \(p^2\). The restriction to a hyperplane cannot be identically zero, since a rank-five form has no totally isotropic four-dimensional space. Thus such a null vector exists for the primes under consideration. Lift \(\bar e\) to a bounded integer vector \(y\) and take
\[
 e=2\langle e_0,y\rangle y-F(y)e_0 .
\]
It is exactly isotropic and its reduction is a nonzero multiple of \(\bar e\). An arbitrary desired modular \(w\perp e\) can be lifted to an exact integral \(w\perp e\): for a coordinate \(k\) whose unit coefficient in \(\langle e,\cdot\rangle\) is \(h\), replace an integer lift \(w_0\) by \(h w_0-\langle e,w_0\rangle{\bf e}_k\) and correct the unit multiplier modulo \(p\). These lifts have polynomial height. At \(x_0\) the reachable transvection derivatives modulo \(p\) then include \(e^\perp\cap x_0^\perp\): given \(v\) in that intersection choose \(w=v/(4\langle x_0,e\rangle)\) in (21). The chosen direction \(e\) makes \(\lambda\) nonzero on that intersection.

Choose one such \(T_1\) to have nonzero two-lag derivative vector \(v_1\); choose \(T_2\) with derivative vector \(v_2\) not parallel to \(v_1\), by applying this observation to the nonzero functional whose kernel is the line of \(v_1\). Then
\[
 x(\zeta)=T_2(c_0\zeta^2)T_1(\zeta)x_0,\qquad c_0\in\{1,2\},
\]
has first and second two-lag coefficient vectors that are linearly independent over \(\mathbb F_p\): the second is a fixed vector from \(T_1\) plus \(c_0v_2\), so at most one of the two choices fails. The raw coordinates are polynomials in \(\zeta\) of degree at most six. This preparation uses the original record and \(p\) but never the future common \(j\).

Now let \(r_0\in[0,p-1]\) be the integer lift of the genuine old secant label \(r\) and set \(\zeta=j(j-r_0)^2\). This gives actual integer quartets for **every** integer \(j\), with a true common cubic sum and polynomial height for \(0\le j<p^a\) with fixed \(a\). Both \(j=0\) and \(j=r_0\) restore the exact original record. Every primitive combination of the two actual lag phases is nonconstant modulo \(p\) by the independent first two coefficients; after the substitution its degree is at most 54. Its derivative vanishes at \(j=r\). Consequently, if any number of original records share one nonconstant coefficient vector (modulo the constant term) of the actual phase, their genuine labels \(r\) all lie among the at most 53 roots of that one nonzero derivative. This holds also when the primitive phase coefficients are record-adaptive, chosen before \(j\); the same integer deformation works for all choices of directions.

We can therefore charge same-shape pairs by the old source-wise \(r\)-histogram without assuming a small supplied menu. For different shapes the complete mean is \(O(53p^{-1/2})\) at \(p\), or \(O(53p^{-\lceil\lfloor a/2\rfloor/53\rceil})\) at depth \(p^a\) by the stationary argument in §7. The same weighted Cauchy estimate as in §8 follows, with these respective off-shape errors. With fixed integer Fourier coefficients on the two cuts these are literal real frequencies \(m_1/p^a,m_2/p^a\) on the true fixed-cubic integer scores. Original complex weights may be kept independently, with no continuity in the old real phase claimed here. The label was deliberately inserted into the motion, so this gives neither a new nonzero Fourier phase at the original marked center nor a small alphabet in which all the new integer roots lie. In particular it does not count the unrestricted original eighth moment.


## 10. Preserve every old native digit and the actual base angle; scatter at the next depths

The integer realization of §9 can also preserve a designated **actual real angle** exactly while changing the angle by a deeper physical \(p\)-step. Fix integers \(h,a\ge1\) and put \(Q_0=p^h,\ q=p^a\). In (21) multiply the input variable of both transvections by \(Q_0\), keeping the same genuine original \(r\)-tag:
\[
 x_j=T_2(Q_0\zeta(j)^2)T_1(Q_0\zeta(j))x_0,\qquad
 \zeta(j)=j(j-r_0)^2.
\]
The resulting integer quartets are individually congruent to the old roots modulo \(Q_0\) (also after undoing the fixed affine change of the cubic); the equality of their true fixed-cubic scores is exact. In particular all old \(p\)-digit readings through depth \(h\), not just the original native two-sum mark, stay the same for every \(j\). For any genuine old angular phase at \(\theta_0=m/Q_0\), all the individual integer root-score phases, hence all its cut phases, are unchanged at that same real angle throughout the orbit.

Any desired old winning real angle \(d\) on a polynomial-height roster can first be replaced by its nearest point \(\theta_0\) on this genuinely fine rational grid: the old individual scores and genuine lags have polynomial height, so for fixed sufficiently large \(h\) the entire old weighted signed coefficient changes by \(O(n^{-C}W_p)\) for any prescribed \(C\). This retains the old positive lower at the actual angle \(\theta_0\); it does not merely use its shallow residue, and it does **not** assert that the phases on the transformed roots are close at the old unrounded \(d\). The same argument works for a fixed list of original real angles. For the signed/depressed recut the two original entries in each paired slot are in the same monotonicity tail after discarding finitely many roots. This removal costs at most \(O_f(LBn^4)\) on the old native roster: once one source coordinate is fixed there are at most \(n^3\) sources, and for a given source one can choose a first target root in at most \(n\) ways, its native mate in \(O(B)\) ways, and the complementary true dyad in at most \(L\) ways. Apply symmetry for a fixed target coordinate.

For the new genuine cut lags let \(\mathscr E_I(j)=(E_I(x_j)-E_I(x_0))/Q_0\). These are integer polynomials in common \(j\), and their **vector** for the two cuts reduces to
\[
 \bigl(\mathscr E_{12}(j),\mathscr E_{13}(j)\bigr)
          \equiv v_1\zeta(j)+v_2\zeta(j)^2\bmod p,
\tag{22}
\]
where \(v_1,v_2\) are the independent first derivatives of the respective two transvections from §9. Indeed, modulo \(pQ_0\) all quadratic errors in the motions and all higher Taylor terms of the integer scores vanish, since \(Q_0^2\) is divisible by \(pQ_0\). This improves the reduced shape degree to at most six and keeps the marker \(r\) as a root of the derivative. Any primitive linear combination (allowed to vary by record, chosen before \(j\)) is nonconstant. A same-shape class now has at most five possible genuine \(r\)'s, and is charged by the same old source histogram. The remaining correlation is \(O(5p^{-1/2})\) at \(a=1\), and \(O(5p^{-\lceil\lfloor a/2\rfloor/5\rceil})\) for \(a\ge2\).

For the last assertion it is enough to use the derivative's degree \(k\le5\) **after reduction** modulo \(p\), even though the actual degree can be higher. If \(k+1\) stationary roots modulo \(p^m\) are pairwise distinct modulo \(p^{\lceil m/k\rceil}\), divide the original integer derivative by the monic product of their \(k+1\) linear factors. The remainder has degree at most \(k\) and still reduces to the same nonzero polynomial modulo \(p\). It has the same values at the chosen roots as the derivative; Lagrange interpolation as in §7 now contradicts that reduction. A nonzero constant reduced derivative has no stationary roots.

At a fixed integer test frequency \(m_I/q\), \(e_q(m_I\mathscr E_I(j))\) is the ordinary real Fourier phase on the true lag at the **added** frequency \(m_I/p^{h+a}\), times the fixed old factor \(e(-m_I E_I(x_0)/p^{h+a})\). With any designated old actual base angle \(\theta_0\) as above, this is therefore the real phase at \(\theta_0+m_I/p^{h+a}\) on the same conservative integer motion, with the old bounded weights adjusted by an exactly known fixed factor. Both the old base phase and all old residue tests are exactly preserved, while the truly deeper physical phase scatters off that base. This remains an orbit of new integer roots, not a comparison of \(H(d)\) and \(H(d+\eta)\) **on the unchanged original input \(A\)**. The original center can still win; this section does not establish density of the orbit in \(A\).

**Provenance:** same-source native scatter and conserving Möbius/conic deformation. All cuts are made on the genuine original marked cells; no external submission.
