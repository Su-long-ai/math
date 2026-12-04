# Three native references control arbitrary multiplicative gauges and the averaged short-C4 Mellin fourth

**Status: proved on the literal, original true transition carrier.** This
is stronger than a per-origin prescribed value: the candidate column may
now carry an arbitrary separate unit, and the average over all multiplicative
characters of the fourth Schatten moment of the same live matrix gains
a half power at the diffuse root-scale top band. No bound for an individual
arbitrary character, no large signed mode, and no unrestricted scalar
eighth moment are claimed.

## 1. Geometry of two relative quotients, with no surviving free row unit

Work in characteristic \(p>3\) (or zero) on the good literal charts of the
[all-prime common-neighbour note](https://github.com/Su-long-ai/math/blob/4b2d4a7b012c1b126b2217c822dd206d030f794a/notes/b09-all-prime-irreducible-residue-curve.md).
Write \(f(z)=z^3+\kappa z,\ Q(z,w)=z^2+zw+w^2+\kappa,\ d(z,w)=
f(z)-f(w)\), and use its literal \(\phi\). Three actual reference transitions
are \(E_i=(a_i,b_i)\), \(a_i=(x_i,y_i)\), \(b_i=(X_i,Y_i)\), with original
common increment \(T\), all relevant gaps and scores nonzero and all
\(\phi(a_i,b_i)\) units. Assume the six head scores \(f(x_i),f(X_i)\)
are pairwise different; it suffices to keep the needed pairs distinct.
Take \(f'(x_i),f'(X_i),f'(Y_i)\ne0\); extra derivative flags cost
\(O(Ln)\) true reference rows below. For a candidate \(F=(c,e)\),
\(c=(u,v),e=(z,w)\), put \(P_i=\phi(a_i,c)\phi(b_i,e)\).
The desired relative fibres are
\[
 d(e)=d(c)+T,\qquad P_2/P_1=\lambda_2,\qquad P_3/P_1=\lambda_3,
 \quad\lambda_2,\lambda_3\ne0,                                      \tag{1}
\]
with all factors live. The original integer increment, not a freely
chosen residue condition, remains available in the later lifting.

Fix either algebraic root \(\alpha\) of \(Q(u,x_1)\). It differs from
\(x_1\), and \(f(\alpha)=f(x_1)\) differs from \(f(x_i)\) for \(i>1\).
Put
\[
 B_i^\alpha=\alpha+\frac{Q(x_i,y_i)}{x_i-y_i}-y_i+
                         \frac{Q(\alpha,x_i)}{\alpha-x_i}\quad(i=2,3).
\]
The only additional flags are
\[
 \frac{d(b_2)}{(X_2-Y_2)^2}\ne
 \frac{d(b_3)}{(X_3-Y_3)^2},\qquad B_2^\alpha\ne B_3^\alpha.           \tag{2}
\]
With these flags the live variety (1) cannot dominate the candidate
first chord plane. The proof works for every \(\lambda_2,\lambda_3\).

Suppose it did dominate. As in the all-prime proof, specialize \(u\) to
\(\alpha\) with \(v\) still transcendental, taking a finite multisection
and a valuation extension if needed. \(\phi(a_1,c)\) vanishes to positive
order and \(\phi(a_2,c),\phi(a_3,c)\) are units (their leading \(v^2\)
coefficients do not vanish). Thus both ratios \(\phi(b_1,e)/\phi(b_i,e)\)
have poles. The target \(e\) cannot diverge: its score has a nonzero
finite generic residue, and at any such target infinity both
reference multipliers have the same order, as in Step A of the all-prime
proof (order \(z\) on primitive \(w/z\), \(z^3\) on \(w/z\to1\)).
The specialized \(z,w\) are finite with \(d(z,w)\) transcendental.

If the first target switch denominator
\[
 D_1(z,w)=(z-X_1)Q(w,Y_1)-(w-Y_1)Q(z,X_1)
\]
were nonzero, both second and third target numerators would vanish at
specialization. A head factor \(f(z)-f(X_i)\) makes \(z\) constant.
The other reference's head factor cannot also vanish, and its ordinary
determinant is quadratic in \(w\) with nonzero leading coefficient
\(X_j-Y_j\), so \(w\) would likewise be constant. If both ordinary
determinants vanish then \(d(z,w)/(z-w)^2\) equals both of the distinct
constants in (2), impossible; the nonzero transcendental score rules
out \(z=w\). Therefore \(D_1(z,w)=0\).

As proved in Step B of the all-prime note, \(D_1=0\) is an absolutely
irreducible cubic; its two degree-two projections over the switch
parameter have different branch-pair means. Let \(K=\bar k(D_1)\) be
its function field. The specialized equation \(f(v)=f(x_1)+T-d(z,w)\)
is irreducible over \(K\): on the \((\infty,\infty)\) switch branch its
right side has a pole of order two, while a cubic value has pole order a
multiple of three. Thus under the natural embeddings in the function
field \(K(v)\),
\[
 K\cap\bar k(v)=\bar k(f(v)).
\]
Indeed the intersection contains \(\bar k(f(v))\), the extension
\([\bar k(v):\bar k(f(v))]=3\) is prime, and \(v\notin K\).
This argument is independent of any inertness or of which root
\(\alpha\) is chosen.

Each of \(\phi(b_2,e),\phi(b_3,e)\) restricts to a nonzero rational
function on \(D_1\). Its ordinary determinant has degree two, its head
factor is not identically zero, and its cubic switch denominator cannot
be proportional to \(D_1\): both leading forms are \(zw(w-z)\), whereas
the coefficients of \(w^2,z^2\) are \(-X_i,Y_i\). The generic valuation
residue of \(P_2/P_3=\lambda_2/\lambda_3\) therefore forces
\[
 \frac{\phi(a_2,(\alpha,v))}{\phi(a_3,(\alpha,v))}
       \in K\cap\bar k(v).
\]
At \(v=\infty\) the individual phases approach finite nonzero values,
with normalized \(v^{-1}\) coefficients \(B_i^\alpha\): divide their
two quadratics using first two numerator coefficients
\(x_i-y_i,\ (x_i-y_i)\alpha+Q(x_i,y_i)\), and denominator coefficients
\(\alpha-x_i,\ (\alpha-x_i)y_i-Q(\alpha,x_i)\).
Their quotient has a nonzero normalized \(v^{-1}\) coefficient by (2).
A rational function of \(f(v)\) with finite nonzero limit has no \(v^{-1}\)
or \(v^{-2}\) term. This contradiction proves non-dominance.

## 2. Exception ledger and exact lift

Use the old native prime and actual root/score-injective \(A_p\), exact
increment \(T\), and \(L=M^{o(1)}\) true binary lifts at a nonzero score.
A bounded-degree proper projected source locus supplies \(O(n)\) ordered
actual source chords by slicing, including its finitely many exceptional
vertical lines. Given one of them, the exact increment already fixes
the exact target score, so (1) supplies \(O(Ln)\) true candidates,
uniformly in both values. All imposed polynomials, localizations and
ambient dimension are bounded, so the degrees in that projection bound
are uniform. This is **not** completion of the residue target field.

There are only \(O(Ln)\) individually critical references, by fixing the
raw root at one derivative-critical residue, choosing its actual chord
mate and using the fixed exact score for the opposite chord. After those
rows are dropped, for every \(E_1\) only \(O(Ln)\) reference \(E_2\)'s
violate distinct-head requirements. For each permissible \(E_1,E_2\)
fix the same one algebraic root \(\alpha\) for all possible \(E_3\)'s;
there are \(O(Ln)\) bad thirds. Head coincidences are paid as for \(E_2\).
The first equality forbidden by (2) is a proper bounded-degree plane
equation in \(b_3\), so it contours \(O(n)\) actual \(b_3\)'s before
the true complementary lifts. For the other equality of (2), fix the
physical first root \(x_3\). In \(y_3\) the expression \(B_3^\alpha\)
has a simple pole at \(y_3=x_3\) of nonzero coefficient, by
\(Q(x_3,x_3)=f'(x_3)\ne0\); the other \(y_3\) term is linear.
The denominator \(\alpha-x_3\) cannot vanish by distinct head scores.
Thus the equation has \(O(1)\) possible \(y_3\) residues, even when the
prescribed coefficient and \(\alpha\) are in a quadratic extension.
Again the complementary exact score costs \(L\). These exceptional triples
have at most \(O(Ln)s^2\) occurrences in any common roster of \(s\)
references, including repeated references. With reference weights \(b\)
of sum \(B\), their total weighted mass is \(O(Ln\|b\|_\infty B^2)\);
this also includes triples involving individually critical rows.

## 3. Actual short opposite pairing: rank-one field gauge rejection

On either genuine short-C4 opposite transition graph with the original
readout order, write
\[
 H(E_i,F)=
 \frac{\phi(a_i,b_i)\phi(c,e)}{\phi(a_i,c)\phi(b_i,e)} .
\]
Comparing \(H(E_i,F)/H(E_1,F)\) cancels the **same candidate**
vertical factor. Prescribing both ratios is exactly (1), with nonzero
constant reference scalars absorbed into its two units. The two graph
shores may be the same underlying physical set, but they have their
actual ordered roles. There is no exchange of the \(02|13\) and \(03|12\)
partitions after exposing an opposite pair.

Let \(N_L,N_R\) be the two actual transition counts and \(a(E),b(F)\)
arbitrary field units. In the subgraph \(H(E,F)=a(E)b(F)\), any three
clean references have \(O(Ln)\) common true neighbours. The same holds
with \(O(Ln k^2)\) if one allows \(H(E,F)/(a(E)b(F))\) in a common
subgroup of order \(k\), since only two independent ratio values are
needed, each in that subgroup. Critical references contribute
\(O(LnN_R)\) edges. For a remaining column with degree \(s\ge C Ln\)
a constant fraction of its ordered triples are clean by the local
exception budget. Summing these triples and applying Hölder gives
\[
 e_{\rm gauge}\ll M^{o(1)}\bigl(k^{2/3} n^{1/3}N_L N_R^{2/3}+nN_R\bigr).
\]
This remains valid under extra arbitrary static masks. Count actual
C4 completions separately by the existing subpower recovery of one
opposite pair at exact \(T\). At \(U\asymp n^2\), the flat positive C4
lower in [the high marked dyad note](https://github.com/Su-long-ai/math/blob/3c18b7191f6312e876cb5093de0eb63b73fd9dd0/notes/support-high-marked-c4-holonomy-anti-concentration.md)
therefore rules out rank-one equality on more than \(M^{o(1)}n^{-1/3}\)
of its actual C4s (\(k=1\)). For general \(U\), the leading relative
cost is \(M^{o(1)}k^{2/3}n^{13/3}/U^{7/3}\).
A single character of order \(d\) gives subgroup order \(k=(p-1)/d\):
this also rules out exact complex rank-one character alignment on a
substantial fraction for \(d\ge n^{1/2+\varepsilon}\) at the top band.
For complex row and column unit factors one takes a gauge separately
on each connected component of the exact equality graph, turning the
factors into \(d\)-th roots by following edges, then lifts them to the
field. This is exact alignment, not an approximate rank-one inverse for
general vectors and not a bound for an arbitrary character such as Legendre.

## 4. True weighted average over all multiplicative characters

Let \(W_{EF}\) be a static complex matrix supported on the genuine live
transition graph of **one** opposite pairing, with
\(|W_{EF}|\le\sqrt{b_E c_F}\), \(B=\sum b_E,\ C=\sum c_F>0\). Arbitrary
subgraph masks and coefficient signs/phases are allowed. Define
\(A_\chi(E,F)=W_{EF}\chi(H(E,F))\). Then
\[
 \frac1{p-1}\sum_\chi\|A_\chi\|_{S_4}^4
 \ll B^2 C^2\,\min\left\{1,\
       \sqrt{Ln\left(\frac{\|b\|_\infty}{B}+
                     \frac{\|c\|_\infty}{C}\right)}\right\}.          \tag{3}
\]
For each ordered \(F,F'\) let \(m_{F,F'}(h)\) be the total \(b_E\)
on live common rows with \(H(E,F)/H(E,F')=h\).
Average the actual Schatten trace by character orthogonality before
taking any absolute values: its four-term character is the
multiplicative quotient on that true transition rectangle. The absolute
upper for the surviving part is
\[
 D_2=\sum_{F,F'} c_Fc_{F'}\sum_h m_{F,F'}(h)^2 .
\]
Written with three ordered references instead, the corresponding \(D_3\)
counts both relative ratios equal between \(F\) and \(F'\): the column
map for fixed \(E_1,E_2,E_3\) is
\(F\mapsto(H(E_2,F)/H(E_1,F), H(E_3,F)/H(E_1,F))\).
For clean triples each bin has weight at most \(O(Ln\|c\|_\infty)\)
and total bin weight at most \(C\), giving \(O(Ln\|c\|_\infty C B^3)\).
For bad triples §2 gives \(O(Ln\|b\|_\infty B^2 C^2)\).
Finally \(D_1\le BC^2\) in this moment notation and
\(D_2\le\sqrt{D_1D_3}\). The trivial bound gives the other part of the
minimum in (3). With diffuse marginals on \(N\asymp n^2\) true
transitions, (3) gives a true \(M^{o(1)}n^{-1/2}\) fourth-average gain.
The nonprincipal average with the same normalization is bounded by
the all-character average by nonnegativity.

This is on the real physical readout of one short opposite pairing.
It permits, for example, any additional independent frequency fixed
in \(W\) before the \(\chi\)-average, uniformly in that frequency.
It does **not** permit a coefficient mask chosen as a function of
the averaged character, nor multiplication by the second opposite
holonomy using that same character. If one pair has several true C4
completions, first combine its coefficients at that pair and verify
the new envelope; the subpower *count* alone does not prove a weighted
envelope for a different historical operator. No insertion into the
old centered source is claimed absent its exact same-carrier projector.

[Exact split-prime regression](https://github.com/Su-long-ai/math/blob/9a62f1d2b259b22e30feddff2033864be8d4bddb/experiments/check_support_b09_three_reference_relative_holonomy.js):
171 genuine field reference triples, 403473 live candidate probes,
six primes, three cubic coefficients and exact increments including
reduction zero. The largest distinct projected counts in the computed
relative bins are \(5,9,11,14,18,27\) for \(p=11,13,17,19,23,29\).
These are not proofs of the uniform dimension claim. The bank-level
physical and full-support-hole C4 regression is separate in the linked
high marked dyad note.

## 5. The quotient also survives a rational true-score gauge per origin

There is no need to prefreeze the candidate's true chord score modulo
the native prime. In (1) let \(\lambda_2,\lambda_3\) be any nonzero
rational functions of bounded degree in \(d(c)\); their coefficients
can depend arbitrarily on the three references. Work on their live
domain. The same \(O(Ln)\) conclusion holds. In the specialization
\(u=\alpha\), \(d(c)\) becomes \(f(x_1)-f(v)\), transcendental, so these
functions have nonzero unit residues. Step A and the forcing of
\(D_1=0\) are unchanged. At the last step their ratio belongs to
\(\bar k(f(v))\) and therefore to \(K\). The same field intersection
and nonzero \(v^{-1}\) coefficient give the contradiction, with the
same clean-triple budget. The degree for projection is still uniform
in coefficients for every fixed bound on the degrees of the gauges.

Consequently all of §§3–4 remain valid for the **actual twisted**
phase
\[
 \widetilde H(E,F)=H(E,F)/A_E(d(c_F)),
\]
where \(A_E\) is any per-origin bounded-degree nonzero rational
function of one field variable. Poles or zeros of \(A_E\) on the
candidate score cost only \(O(Ln)\) lost neighbours per origin: their
boundedly many score residues each give at most \(3n\) actual first
chords (fix one raw root, solve the other cubic over the field and
use injection), then lift the complementary true exact score.
In particular the twisted-phase geometry does not have to pay a new
factor \(p\) for summing every value of this physical score coordinate.
This is not valid for arbitrary \(\lambda_i\) depending on one of
\(u,v,z,w\) separately; for example a factor \(f(u)-f(x_i)\) can
cancel exactly the valuation used at \(u=\alpha\).
