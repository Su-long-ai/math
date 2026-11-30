# Combining a dominant crossed norm prime with true resultant alignment

The [crossed norm](cross-norm-adaptive-resultant-curves.md) keeps a
true factor of the first resultant, but its analytic selection groups
the chords differently from the original resultant comparison.
Both can nevertheless be imposed **on the same genuine collision**.
The result is a two-prime lower extraction, not an upper for the
resultant off-diagonal.

Use the fixed integral depressive cubic \(f(X)=X^3+kX\),
actual scores \(V_i=h_i C_i\), and roles \(1,2,s,4\).
Use the exact notation of the crossed norm note:
\[
 d=V_1-V_2=V_4-V_s,\quad D=V_1+V_s=V_2+V_4,\quad
 L=h_1,\quad H=h_2,\quad
 N=[D-H(C_1+C_s)]^2+(LH)^2.
\]
Write \(\Delta=R-R'\) for the difference of the two **true
four-cross-factor** resultants in the original \(d\)-pairing.
Retain the actual injective positive tail, with \(T=\int|F|^8\).
At \(M\asymp n^2\), suppose \(T\ge n^{5+\delta}\), \(0<\delta<1\).
For fixed positive \(\kappa,b\) with
\[
                              \kappa+6b<\delta,
\]
there are \(\gg T/(\log(2n))^2\) total true tuples with prime labels
\(p\asymp n^{1+\kappa}\), \(p\equiv1\bmod4\), and
\(q\asymp n^b\), satisfying simultaneously
\[
                    p\mid N,\qquad q\mid\Delta,\qquad
                   N\Delta\ne0.                          \tag{1}
\]
They may be required to have all eight roots distinct and satisfy
the full public predicate and to have \(d,D\ne0\). The two moduli divide **different**
actual labels; no claim of an exact short curve follows.

## 1. Positive first phase in the original pairing

For the true first block at its exact scalar subtotal \(d\), form
\[
                  A_d(\theta)=
                    \sum_{V_1-V_2=d} e(\theta R).
\]
The partner block with \(V_4-V_s=d\) has the same scalar-labelled
resultant spectrum: interchange the two chord roles in (2) of the
crossed norm note, which preserves its resultant. Thus the exact
count \(J_q\) with \(q\mid\Delta\) equals
\[
            q^{-1}\sum_{j\bmod q}\sum_d |A_d(j/q)|^2
                        \ge T/q                           \tag{2}
\]
solely from positivity. For the later profiles first remove \(D=0\)
and \(LH=0\), at absolute \(O(M^\eta n^5)\) cost, using binary
fourth/sixth moments and repeats. The available starting count still
exceeds a constant times \(T/q\), since \(b<\delta\).
We can remove \(\Delta=0\) **after** the second selection:
on eight distinct roots its absolute cost is \(O(M^\eta n^4)\)
by the [fixed-resultant shapes](fixed-resultant-shapes.md).
Keeping it temporarily preserves the simple typed matrix.

## 2. Crossed banks and their residue compatibility

On the two independent sides at each exact \(D\), bank the actual
inner pair \((1,s)\) and outer pair \((2,4)\) by their **four true
endpoint residues modulo \(q\)**. The inner label remains the
actual pair \((C_1+C_s,L)\); the outer one is \(H\).
Let \(K_{D,q}\) be the zero-one compatibility matrix of these
two banks, with entry \(1\) if the resulting true residues satisfy
\(R=R'\bmod q\). Only banks with the proper \(D\) modulo \(q\)
are included. The exact \(D\) is not replaced by its residue.
For all large \(q>3\),
\[
     \|K_{D,q}\|_{2\to2}\ll
       \begin{cases}q^2,&q\nmid D,\\ q^{5/2},&q\mid D.
       \end{cases}                                       \tag{3}
\]

Here is the actual row/column proof. The four-residue level of
either side has \(O(q^3)\) entries, by choosing three endpoints
and solving for the remaining cubic, with bounded multiplicity.
Fix an inner bank and first suppose \(h_s\ne0\bmod q\).
Choose the two residues of chord 2, leaving a prescribed scalar
score \(t=D-V_2\) for chord 4 and a prescribed value of \(R'\).
If \(t\ne0\), its scalar curve \(f(x)-f(y)=t\) is absolutely
irreducible over the finite field: in gap and center it is
\(h(h^2+3S^2+4k)=4t\), so the defining square has a simple pole
at \(h=0\) over the algebraic closure. The prescribed
resultant polynomial has highest cubic part proportional to
\(xy(x-y)\) with nonzero constant, whereas the scalar cubic
has highest part \(x^3-y^3\). They cannot share the scalar
curve as a component. Bézout therefore gives only boundedly
many residues for chord 4. If \(t=0\), there are only \(O(q)\)
choices of chord 2 at score \(D\), then \(O(q)\) chord 4
choices even before checking its resultant. The row sum is
thus \(O(q^2)\).
If \(h_s=0\bmod q\) but \(L\ne0\bmod q\), the condition is
\(R=0\bmod q\). One of the three genuine factors
\(H,x_1-x_2,y_2-y_1\) must vanish, leaving \(O(q)\) chord 2
entries, each with \(O(q)\) chord 4 choices.
The corresponding column proofs use the same symmetry of (2)
under switching each pair of chords. The only larger rows or
columns have **both** their side's gaps zero. Those lie at
\(D=0\bmod q\) and there are at most \(q^2\) such banks per side.
Each exceptional rectangular block has operator norm at most
its Frobenius norm \(O((q^2q^3)^{1/2})\); on the rest use the
maximum row and column sums \(O(q^2)\). This proves (3),
including all residue degeneracies without assuming actual
endpoints in different \(q\)-cells).
[Finite exact checks](../experiments/crossed_resultant_prime_bank_checks.py)
verify this row classification and the genuine crossed unit
centering on actual tuples. They are regressions, not the proof.

## 3. Signed Gaussian average through the actual matrix

Fix \(q\), and for each split \(p\) choose
\(\iota_p^2=-1\bmod p\). Centre the inner unit profile of
\(a=C_1+C_s+\iota_p L\), separately for each inner bank at \(D\),
and the outer unit profile of \(H\), separately for each outer
bank. Impose the permutation \(H=D/a\) on the units with
\(p\nmid D\). For fixed \(p,D\) the error after the principal
term is the pairing of the two centered banks with
\(K_{D,q}\) on the bank indices and this unit permutation on
the residue index. It is bounded by
\(\|K_{D,q}\|\) times the two combined Euclidean norms.
There are no centered--constant cross terms, because the
permutation preserves constants within every bank.

Summing over the banks does not increase either exact
fourth-scale squared norm: the banks are nonnegative subprofiles
of the ordinary gap profiles before reduction. The outer
[additive large sieve](dominant-prime-actual-gap-profile-mean.md)
therefore still bounds its total centred squared norm by
\(O(M^\eta P n^4)\) at \(P=n^{1+\kappa}\).
The [Gaussian inner argument](gaussian-cofactor-singleton.md)
still bounds the inner one by \(O(M^\eta(P n^4+T))\).
Indeed an exact joint coincidence uses the fourth-scale
diagonal; an unequal exact pair colliding under the linear
projection at \(p\) has \(p\) dividing its fixed nonzero
squared distance, with bounded prime labels. No extra count
for the number of banks enters either squared norm.

For a positive proportion of \(q\)'s in its prime band,
both of these variance bounds gain an additional factor
\(1/q\) (up to \(M^\eta\)) when restricted to **nonzero exact
\(D\) with \(q\mid D\)**. Before the modular projection each
of the two full ordinary squared-norm sums is fourth scale
and the full \(\sum_D\) of squared total score profiles is
at most \(T\). On the stated restriction their total over
\(q\)'s is bounded by the same budgets times the bounded
number of prime divisors of each exact nonzero \(D\).
Markov in the \(q\) band gives these typical bounds
simultaneously; the bank splitting only reduces them.
This also bounds the restricted modular unequal-label
contribution by \(O(M^\eta T/q)\), using the same Gaussian
prime-label argument, now with the restricted squared
total score profiles.

For any such \(q\), Cauchy over \(p,D\) with (3) gives total
signed error
\[
   O\!\left(M^\eta\left(q^2+\frac{q^{5/2}}{q}\right)
             \sqrt{P n^4(P n^4+T)}\right).
\]
The principal term before unit trimming is \(J_q\sum_p(p-1)^{-1}\).
A genuine tuple with \(DLH\ne0\) is lost to a unit condition at
only boundedly many \(p\)'s, since any such \(p\) divides the
nonzero integer \(D H[(C_1+C_s)^2+L^2]\). Hence its principal
loss is \(O(J_q/P)\). The error is power-smaller than
\(T/(q\log n)\) under \(\kappa+6b<\delta\).
The surviving aligned tuples really satisfy \(p\mid N\).

After this sum over \(p\), each tuple with \(LH\ne0\) has
a nonzero \(N\) of polynomial height and bounded prime labels.
Trimming all public exceptions costs only \(O(M^\eta n^5)\);
the equal-resultant branch, \(d=0\), and \(L=H,h_s=H\) branches cost
\(O(M^\eta n^4)\) separately. These costs are negligible
even per typical \(q\), relative to \(T/(q\log n)\).
Summing over the positive proportion of \(q\)'s proves (1).

## 4. What this retains for an upper

This is not a claim that a \(q\)-congruence forces a short list
of exact values of \((R-R')/q\). The available true coupled upper
is the [crossed norm and curve theorem](cross-norm-adaptive-resultant-curves.md):
once an actual \(N\) and one exact discrepancy \(R-R'\) are
supplied, it gives \(O(M^\eta n)\) after the indicated pruning,
rather than counting the two tags as independent arbitrary
ambient integers. An upper controlling the achieved tag-pair
distribution, or producing an actual short curve list at the
same measured weights, remains necessary.
