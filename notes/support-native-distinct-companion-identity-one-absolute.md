# One absolute voltage also pays the true distinct-chord companion when both phase derivatives are identities

**Result.** In the actual C02 distinct-chord chart, fix both group derivatives and the actual nonzero native score jump. If both multiplicative derivatives equal one, then fixing just **one** starting absolute voltage gives \(O(1)\) ordered active residue pairs, outside original payable source masks. This completes the identity case of the [moving-phase one-anchor theorem](support-native-distinct-companion-one-absolute.md): whenever a phase moves, one can anchor that port; if neither moves, either port can be anchored. For a moving/identity mixed pair this does not claim that anchoring the identity port works. In all cases a short menu still has to be supplied on an eligible port on the common old weighted support.

We use the exact functions, conventions, signed mask and source ledger of the moving-phase note. In particular the two target ports in each leaf are \((a,v_1)\), \((a,v_2)\). The two actual records are root-private, so \(a'\ne a\) is a live inequation. Prime \(q>3\) is inert and both ratios \(\theta_i'/\theta_i=1\) are actual native equalities. Let \(u=C'-C\ne0\) be the original native score jump, \(b_i=z_i'-z_i\) the fixed additive derivatives, and anchor \(z_1\). Write \(v=v_2\), \(v'=v_2'\), \(j=j_2,\ G=G_2,\ r=a-v\), and similarly for \(r'\).

We retain the earlier source masks, and may discard additionally
\[
 (2j_1+j)(2j_1+3j)(2j_1-3j)=0.
\tag{1}
\]
For each original \(q\), fixing \(x,y_1\) permits only a bounded number of \(y_2\) for these three linear equations. The original fourth source root, target level completions and independently attached prime are counted exactly as in the earlier source ledger, giving \(n^5M^{o(1)}\) original positive incidences. No post-differencing normalization is assigned to this cut.

## 1. The head multiplier is one

Suppose a positive-dimensional live component exists. The arguments of §2 of the moving-phase note apply **without** assuming \(m_1\ne1\): if \(a\) is constant the two heads coincide, violating live privacy; otherwise project dominantly to the first absolute-voltage curve and choose a long infinity branch. The finite primed head is excluded by the same cross-bracket analysis. In the high-\(v\) regime where \(v\) outruns \(a\), the leading second phase order forces the first primed port to be long (\(a'\) of order one relative to \(a\)). In the remaining regime, compare \(C+z_2\) and \(C'+z_2'\): if neither gap tends to \(j\), this also forces order one. At a gap tending to \(j\), the order comparison of the second phase in §4 likewise rules out the short first-primed branch. Thus \(a'=Aa+B+O(a^{-1})\) as in that note, with first-phase identity giving
\[
 A=\omega'/\omega,\quad A^3=1,\qquad
 B=K(\omega')-A K(\omega)=j_1(1-A)/3 .
\tag{2}
\]
Here \(\omega,\omega'\) are the first port’s respective primitive cube slopes.

Assume \(A\ne1\). If \(v\) outruns \(a\), so does \(v'\) by score equality; the leading phase ratio \(A^2\) cannot be one. Hence \(v,v'\) have pole order at most one. Let \(\mu,\mu'\) be their leading ratios to their own heads (zero allowed); score equality gives \(\mu^3=\mu'^3\).

* If \(\mu=0\), then \(\mu'=0\). The coefficient of \(a^2\) in the difference of (4) in the moving-phase note is \((A^2-1)(2j_1+j)\): the unchanged quotient leading coefficient in each head is one. This contradicts (1).
* If \(\mu=1\) and \(\mu'\ne1\), then the first mate’s phase has order strictly above two (either the gap is bounded, or it is unbounded sublinear, giving order \(3-\operatorname{ord}_{\rm pole}(r)>2\)). The other mate is at a nontrivial cubic relative slope, with phase of order at most two, contradiction. Thus \(\mu=\mu'=1\). If one gap is unbounded, both must be, since a bounded gap would give phase of order at least three. The leading second phase is proportional to \(a^3/r\), and the score equality requires \(A^2r'\sim r\), giving a forbidden phase ratio \(A^{-1}\). Hence both gaps tend to finite \(R,R'\). Their phase orders force \(R=R'\): if one limit is \(-2j\), then the other must also be (otherwise only one cross bracket loses its order-two term); otherwise the leading phases are proportional to \(a^3/(2j+R)\), and \(A^3=1\) gives this equality. The score term of order two gives \(R'=A R+2B\), so \(R=2j_1/3\). It is not \(j\) by (1). The order-two term of (4) now gives
  \[
  (A^2-1)\left[2j_1+\frac{3jR}{R-j}\right]=0,
  \]
  impossible since the bracket is \(2j_1 R/(R-j)\ne0\).
* Suppose \(\mu,\mu'\ne0,1\); the cases with just one slope equal to one were excluded by the preceding phase-order comparison. Put \(F(T)=1+T+T^2,\ \mu'=\eta\mu,\ \eta^3=1,\ c=1+2j_1/j\). The order-two comparison of (4) gives \(A^2 F(\eta\mu)-F(\mu)=-(A^2-1)(2j_1/j)\). If one \(F\) is zero then both are, impossible since \(j_1\ne0\). Otherwise the phase of order two has leading factor proportional to \(F(\mu)/[\mu(1-\mu)]\). Thus \(\eta=1\) is impossible (its ratio would be \(A^2\)). If \(\eta=A^{-1}\), the voltage comparison gives \(\mu=A^2 c\), and phase equality yields
  \[
   F(Ac)(1-A^2c)-F(A^2c)(1-Ac)
      =(A-A^2)c(1-c)(2+c)=0.
  \]
  Here \(c\ne0\) because \(\mu\ne0\), \(c\ne1\) because \(j_1\ne0\), and \(c\ne-2\) by (1). If \(\eta=A\), the voltage comparison gives \(\mu=Az\) with \(z^2=c\), and phase equality gives
  \[
   A F(A^2z)(1-Az)-F(Az)(1-A^2z)
      =(A-1)(1-z)^2(1+z)=0.
  \]
  Then \(c=1\), again impossible. These identities hold over the algebraic closure; there is no assumption that the leading mate slope is in the base field.

This exhausts \(A\ne1\). Now \(A=1,\omega'=\omega,\ B=0\). If \(b_1=0\), the first absolute voltage and phase are identical on the same simple long branch. The formal local inverse of the phase gives \(a'=a\), excluded as before. Thus it remains to treat \(b_1\ne0\).

## 2. Nonzero additive drift cannot accompany two identical phases

From the \(a^{-1}\) coefficient of the long phase in the [two-anchor proof](support-native-distinct-companion-absolute-derivative.md),
\[
 a'-a=E/a+O(a^{-2}),\qquad
 E=\frac{j_1^2 b_1}{G_1(1-\omega)^2}=-\frac{j_1^2 b_1}{3G_1\omega}.
\tag{3}
\]
Inertness implies \(\operatorname{Tr}_{\mathbf F_{q^2}/\mathbf F_q}(E)\ne0\). In particular \(E\ne0\). Since both first-port score differences \(D_1,D_1'\) are bounded on the long fixed-voltage branch, the true absolute score relation gives
\[
 f(v')-f(v)=-3Ea+O(1),\qquad
 D_2'-D_2=6Ea+O(1).
\tag{4}
\]

**Mate outruns the head.** Score equality forces \(v'\) of the same order with leading ratio \(\eta^3=1\). In \(C+z_2\) the \(v^2\) term dominates the other terms *after subtraction of the common cubic head leading term* if the two \(v^2\) coefficients differ. By formula (5) in the moving-phase note it forces \(\eta^2=1\), hence \(\eta=1\); then (4) gives \(v'-v=O(a/v^2)\). Write the phase there exactly as \((j/G)a^2 L(1/a,a/v)\) with a rational function regular near \((0,0)\), \(L(0,0)=1\). To see this, divide the cross bracket by \(av^2\) and the cofactor by \(j^2v^2\): the resulting numerator/denominator are units with bounded-degree polynomial expansions in the two arguments. Those arguments change by \(O(a^{-3})\) and \(o(a^{-2})\), respectively (use \(v\) outrunning \(a\) and the bound on \(v'-v\)). Thus the phase difference tends to \(2jE/G\ne0\), contradiction.

**Finite nonzero relative slope different from one.** If the two leading slopes coincide, (4) implies \(v'-v=O(a^{-1})\), hence \(r'-r=O(a^{-1})\). In \(z_2=D_2-G+j(D_2-G)/(r-j)\), the quotient difference is only \(O(1)\) since \(r,r'\) have order one. The pole \(6Ea\) in the difference cannot cancel. If the slopes differ, the order-two comparison of (4) in the moving-phase note gives \(F(\mu')=F(\mu)\), where \(\mu'=\eta\mu,\eta^3=1,\eta\ne1\). Therefore \(\mu=\eta,\ \mu'=\eta^2\), so the two slopes are opposite primitive cubic roots. For the voltage difference to be constant, \(D_2\) must have order exactly two with \(D_2\sim La^2\): at different nonzero gap slopes, a lower order cannot cancel \(6Ea\), and a higher order would dominate it with nonzero coefficient. At this order the phase leading coefficients are
\[
  \frac1{j\mu}\left(1-\frac{j^2 L}{G(1-\mu)^2}\right),\qquad
  \frac1{j\mu'}\left(1-\frac{j^2 L}{G(1-\mu')^2}\right).
\]
This follows from the same long leading terms as the anchored phase, retaining \(R(a,v)=D_2/r\) in its cofactor. Both leading coefficients cannot vanish because the two denominating squared slopes differ. Equality gives \(L=3G/j^2\), a base-field value. Now cancellation at order \(a\) in the voltage difference requires
\[
 6E+jL(\mu'-\mu)/3=0 .
\]
The second term has trace zero, contrary to (3).

**Relative slope zero.** Both \(v,v'=o(a)\). In the exact long division (5) of the moving-phase note, an unbounded \(v'-v\) gives a term \(ja(v'-v)\) exceeding the other contributions to the difference of (4) there: the \(v^2\) difference is \(o(a)(v'-v)\), the head-square and all bounded corrections are \(O(a)\), and the head cube difference is \(6Ea+O(1)\). Therefore \(v'-v\) is bounded. At order \(a\) the quotient remainder difference is then \(O(1)\) (both denominators have order \(a\) and their difference is bounded), so \(v'-v\) must tend to \(-6E/j\ne0\). From (4) this forces \(v,v'\) of order \(a^{1/2}\) with the same leading slope. Now the ratio of the second phases has first deviation \(-(v'-v)/v\) of order \(a^{-1/2}\). All other relative deviations are lower: factor the cross bracket as
\[
 -(v-y_2)R(a,x)\left[\,1-\frac{(a-x)R(v,y_2)}{(v-y_2)R(a,x)}\,\right],
\]
whose bracket changes by \(O(a^{-1})\); the order-two cofactor likewise changes only by relative \(O(a^{-1})\). Thus the required identical phase is impossible.

**Relative slope one.** Both \(v,v'\sim a\) (a cube-root alternative with different slope was already excluded by phase orders). Then \(v'-v\sim-E/a\), so \(r'-r\sim2E/a\). If \(r\) is unbounded \(o(a)\), the quotient term in \(z_2\) changes by \(O(a/r)=o(a)\), using (4), \(D_2=O(a^2r)\), and the size of \(r'-r\). Thus the voltage difference still has its \(6Ea\) pole. If \(r\) tends to a finite \(R\ne j\), the leading voltage coefficient in \(a\) is \(3a^2r^2/(r-j)\); its relative change in \(r\) forces an order-\(a\) drift \(6Ea\,(r^2/(r-j))'|_{R}\). The coefficient must vanish, so \(R=0\) or \(R=2j\). Both have \(2j+R\ne0\). The leading phase coefficient \(-3ja^3/[G(2j+r)]\) then changes by a nonzero term of order \(a^2\) from \(r'-r\); the head change and lower coefficients contribute at most order \(a\). Finally if \(r\to j\), the leading voltage term is \(3j^2a^2/(r-j)\). Constant difference first requires \((r'-j)/(r-j)\to1\), so \(r-j\) tends to zero more slowly than \(a^{-1}\). Subtract the exact fractions: their denominator drift yields a nonzero term of order \(a/(r-j)^2\), while the numerator drift contributes at most \(a/(r-j)\) and is lower. The required equality again fails.

Every possible place is excluded. The finite live residue count follows by the same bounded-degree isolated-fibre Bézout argument as in the moving-phase note; the original signed-injective mask lifts those residues, and the fourth roots are read from their native pair scores. The [formal regression](../experiments/check_support_native_distinct_companion_identity_one_absolute.js) independently checks the key leading identity drifts and the two nontrivial cubic-slope polynomial factorizations. None of these arithmetic upper bounds creates a same-weight absolute-voltage menu; producing such a menu or charging the broad absolute dispersion in the original scalar order is separate.
