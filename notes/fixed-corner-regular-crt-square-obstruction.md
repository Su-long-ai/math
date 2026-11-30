# A fixed actual corner with polynomially many regular CRT-square completions

This is an integer obstruction to an unconditional *subpower fixed-corner fibre bound* in the [anchored CRT-square reduction](anchored-crt-squares-at-fifth-threshold.md). It is not an obstruction to an \(M^\eta n\) square bound for a whole external block, nor to the weighted \(n^5\) target. It keeps both incompatible residue pairings, exact \(p^2q^2\) resultant divisibility at the selected primes, and the public exclusions.

At \(n\asymp\sqrt M\), for any fixed \(a,b>0\) with \(a+b<2/3\), the construction has a single actual input supporting all pairs of distinct sufficiently large primes \(p\equiv q\equiv2\bmod3\) in dyadic intervals \(p\asymp n^a,q\asymp n^b\). For each pair, there is one nonzero exact level, one fixed **actual** corner of the inner square, and four further fixed actual external roots. These same five actual roots admit
\[
                    \gg n^{2/3-a-b}
\]
inner square completions. The same lower bound remains after requiring the shared gcd of any two disjoint crossing scores, other than the prescribed prime factors \(p,q\), to be \(<M^\kappa\) for any fixed \(\kappa>0\).

## 1. A non-scaling external score identity

Write \(A_i=s^3+6i^3,\ B_i=s^3-6i^3,\ C_i=6i^2s\), so direct expansion gives
\[
                          A_i^3+B_i^3-C_i^3=2s^9.
\]
Take \(D=110860\), and set
\[
\begin{array}{ll}
 U_1=368253 A-429226 C,&U_2=367747 A-306774 C,\\
 V_1=343140 A-299760 C,&V_2=386880 A-430260 C .
\end{array}
\]
The exact binary cubic identity
\[
 U_1(A,C)^3+U_2(A,C)^3-V_1(A,C)^3-V_2(A,C)^3=D^3(A^3-C^3)
 \tag{1}
\]
can be checked by its four coefficients. One way to find it is to take the split symmetric taxicab plane with \(S=(243,1600,484,1587)\) and \(w=(x,11y/20,y,-9x/23)\), so \(\sum\epsilon_i S_i^3=\sum\epsilon_i S_iw_i^2=0\) for \(\epsilon=(+,+,-,-)\). In the signed eight-root identity for \(S_i u\pm w_i\), identify \(X_{1,+}=X_{3,+}\) so those cubes cancel, and assign \(X_{1,-}=C,\ X_{3,-}=A\). Solving the three linear conditions and clearing denominators gives the four terms above. In particular (1) is not a scaling of a single outer root or an imposed proportional pair of outer roots.

Use the inner and outer blocks
\[
 (a_0,DC_i;DA_i,DB_i),\quad (U_1,U_2;V_1,V_2),
 \qquad a_0=DB_j,\quad (A,C)=(A_j,C_j).
\]
Their opposite exact defects are \(\ell=a_0^3-2D^3s^9\) and \(-\ell\), by (1). The fixed actual corner is \(a_0\), the four fixed outer roots are \(U_1,U_2,V_1,V_2\), and only the other three inner roots move with \(i\).

Take fixed small real intervals about \(i/s=1/10,\ j/s=1/5\). At this exact rational centre the [deterministic check](../experiments/fixed_corner_congruence_square_family.py) verifies all eight roots positive and distinct, both total ordinary and square defects nonzero, no equal opposite-side two- or three-root power sums for powers \(1,2,3\), and no vanishing proper signed chord subtotal or equal scores in any of the \(24\) actual crossing matchings. These are finitely many strict conditions, so they hold on a fixed compact rectangle about the centre. The inner defect is also nonzero and macroscopic there. All ordinary gaps are therefore \(\asymp s^3\), and all the natural tested scalar gaps are \(\asymp s^9\). Finally choose \(s\equiv1\bmod7,\ i\equiv j\equiv0\bmod7\). Each sum of the cubes of three of the four positive roots is \(2\) or \(3\bmod7\), never a cube residue. This ensures the actual public distinguished-triple exclusion even for an external root.

## 2. Genuine nondegenerate squares with exact valuations

For any prime \(l\equiv2\bmod3\), \(l>7\), let \(\alpha_l^3=2\bmod l\) be the unique cube root and put
\[
 r_l=\frac{\alpha_l-1}{2-\alpha_l}.
\]
The identity \((2-\alpha_l)^3=6(\alpha_l-1)^2\) gives \(6r_l^2=2-\alpha_l\), \(6r_l^3=\alpha_l-1\). In particular \(r_l,\alpha_l,2-\alpha_l\) are units, and \(\alpha_l\ne2-\alpha_l\). Work outside a fixed finite set of primes dividing \(D\) and the other constants below, and choose \(s\) a prime \(8\bmod21\). It is distinct from \(p,q\) in the parameter range under discussion. The elementary prime choices for \(s\) and for the dyadic \(p,q\) ranges follow from the prime number theorem in fixed arithmetic progressions.

Choose \(j/s\equiv-r_p\bmod p\) and \(j/s\equiv-r_q\bmod q\), and \(i/s\equiv r_p\bmod p\), \(i/s\equiv-r_q\bmod q\). Then, with unit scalar \(Ds^3\) suppressed, the inner pair values are \((\alpha_l,2-\alpha_l)\) and \((\alpha_l,2-\alpha_l)\) at \(p\) but the reversed order on the negative side at \(q\). In actual root congruences:
\[
  a_0\equiv DA_i,\ DC_i\equiv DB_i\pmod p,\qquad
  a_0\equiv DB_i,\ DC_i\equiv DA_i\pmod q.
\]
Thus the two rows and two columns are distinct, all four cells of the actual square are distinct, and the \(p\)- and \(q\)-matchings are genuinely different. All four roots are units for both primes.

One lift class modulo \(l^2\) is forbidden for \(j\) to obtain \(v_l(\ell)=1\): the derivative of \(D^3(B_j^3-2s^9)\) in \(j\) is a unit at the chosen \(j\bmod l\). Once \(j\) is fixed, each of the two matched gaps at \(l\) has unit derivative in \(i\). Indeed the derivative of \(a_0-DA_i\), or \(a_0-DB_i\), is up to sign \(18Di^2\). For \(DC_i-DB_i\) at \(p\), and \(DC_i-DA_i\) at \(q\), the other derivative is a unit multiple of \(r_l(2+3r_l)\). The value \(r_l=-2/3\) contradicts \(6r_l^2(r_l+1)=1\). Thus forbid only one lift for each gap to make its valuation exactly one. Similarly the normalized ordinary defect has derivative \(12i s\); the square defect has derivative \(144i^3(s^2-3i^2)\). These are units since \(r_l^2=1/3\) would force \(r_l=-1/2\) from the same equation. We may demand exact depth one for both defects too. In particular
\[
 v_p(\ell)=v_q(\ell)=1,\qquad
 v_p(\mathcal R)=v_q(\mathcal R)=2
\]
for the genuine inner resultant \(\mathcal R\). These are strict valuations, not lower bounds from a common dilation.

There are no additional crossing-score zeros at \(p,q\) outside fixed primes. Suppress \(s^3\); the two inner residue values are \(D\alpha_l,D(2-\alpha_l)\) and the outer values are \(\pm60973(2-\alpha_l),\pm43380(2-\alpha_l)\). They are all nonzero and distinct across these six values outside fixed primes: an equality \(c(2-\alpha_l)=D\alpha_l\) for one of the four fixed signed constants would yield \(8c^3=2(D+c)^3\bmod l\), a fixed nonzero integer relation (it cannot hold over \(\mathbb Q\)). The other comparisons have distinct fixed coefficients. The cube map is invertible in the residue field. Each matched inner chord score itself has valuation exactly one by the unit factor \(3x^2\bmod l\) in the divided difference.

The choices modulo \(7pq\) supply \(\asymp s/(pq)\) indices in either permitted real interval. Among the consecutive parameter indices in one such progression, each forbidden lift at \(p\) or \(q\) occupies one index class modulo that prime. Hence the loss is \(O(s/(p^2q)+s/(pq^2)+1)=o(s/(pq))\) when \(p,q\to\infty\) and \(pq\le s^{1-c}\) for fixed \(c>0\). In particular there are \(\gg s/(pq)\) valid external choices \(j\), and, for each fixed \(j\), \(\gg s/(pq)\) genuine square completions \(i\).

## 3. The optional relative-primitivity pruning is actual and uniform

Fix such a \(j\). In the check, each of the \(24\) disjoint pairs of variable crossing-score polynomials (in \(i/s\)) is coprime at \(j/s=1/5\); their resultant therefore remains nonzero after shrinking the fixed \(j/s\)-interval. Upon clearing denominators each actual common divisor divides their nonzero resultant at the fixed \((s,j)\), of polynomial height in \(M\). When only one chord is variable, the common divisor divides the fixed nonzero chord score. In a pair of disjoint variable chords at least one involves \(A_i\) or \(B_i\), so use that polynomial for congruence counting: its leading \(i^9\) coefficient is the fixed nonzero \(\pm216D^3\). In a variable/fixed pair the pure \(C_i\)-variable case has leading coefficient \(216D^3s^3\), but the fixed chord is a unit modulo \(s\). To see the latter, at \(s\equiv2\bmod3\) the cube map is bijective and the fixed root residues are distinct multiples of the unit \(6j^3\), with coefficients \(-D,368253,367747,343140,386880\).

In either case, a coprime-to-\(pq\) common divisor \(d\ge M^\kappa\) is selected from the divisors of one nonzero polynomial-height integer. For each such \(d\), the pinned-variable polynomial has degree at most nine, and a leading coefficient whose nonconstant factor \(s^3\), if present, is a unit modulo \(d\). The [local root-ball argument](fixed-score-progression-square-mean.md#1-congruence-lanes-of-a-pinned-cubic) gives \(M^{o(1)}\) lanes of pitch \(\gg d^{1/9}\). For the upper bound keep only the already prescribed \(i\bmod pq\), discarding the restriction at 7. The lanes combine by CRT because \(d\) is coprime to \(pq\). Thus the number of excluded \(i\) is \(O_\eta(M^\eta(s/(pq)M^{-\kappa/9}+1))\), summed over the divisor choices by shrinking intermediate exponents. This is \(o(s/(pq))\) with the fixed polynomial margin. The \(6\) disjoint fixed/fixed comparisons are coprime as polynomials in \(j/s\) by the check; homogenized Bézout bounds their gcd by a fixed constant times a power of \(s\), and the preceding unit argument removes the \(s\)-factor. This proves the stated optional relative-primitivity, uniformly in \(j\) and \(p,q\). It does not ask for all overlapping chord pairs to have small gcd.

## 4. Size and limitation

Choose \(M=C s^3\) for a fixed sufficiently large \(C\). Put all the roots from both real index intervals in one actual \(A\) (before choosing \(p,q\) or any \(j\)), and pad by small positive integers to \(n\asymp\sqrt M\). The witness families use only \(O(s)\) roots; the padding does not change any predicate on a witnessed tuple. At these primes the input can even meet the usual degree caps: each displayed root family is a polynomial of degree at most three with nonzero leading coefficient mod every selected prime, so its residue populations are \(O(1+s/p)\), \(O(1+s/q)\), and \(O(1+s/(pq))\); the padding interval has its usual uniform caps. Thus the actual outer block can be fixed separately for each \(p,q\) and the same input supplies the completions simultaneously. Fixing \(j\) yields \(\gg s/(pq)\asymp n^{2/3-a-b}\) different squares with the same five roots; the \(C_i\)'s are distinct. The ordinary defects \(h\), and therefore \(h/(pq)\), are also distinct on this sequence.

Without fixing \(j\) this explicit parameter family gives \(\gg(s/(pq))^2\) valid tuples at each prime pair, but only \(O(s^2)=O(n^{4/3})\) tuples unweighted over the given family before counting prime labels. Even with fully regular incompatible pairings, an \(M^\eta\) fixed-corner bound is false; an averaged completion bound at the fifth-power threshold remains unaddressed.
