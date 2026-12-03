# Support — a physically flat anchored CRT cycle surviving both ordinary trims

**An exact local obstruction, not an asymptotic counterexample.** In the
actual singleton-CRT interface, even a fully private strict doubly-rainbow
four-cycle can have exactly zero integer voltage. It can do so with all four
strict rectangles off the ordinary-sum diagonal modulo **both** native primes.
The positive-integer construction below uses \(P(X)=X^3,\ p=101,\ q=107\)
and 22 roots. In conjunction with the
[nonzero-voltage example](support-anchored-nonzero-exact-crt-voltage.md), it
shows that the privacy, strictness and exact-gauge identities by themselves
do not decide between flat and nonflat. This is one cycle, not a large
density model or a counterexample to the scalar eighth-moment bound.

## 1. Exact complementary vertex potentials on rational true roots

Take the anchor pair \((1,2)\), of score \(9\). Use two left and two right
interior vertices. For a vertex with true root \(x\) use constant \(c=1\)
on the left or \(c=2\) on the right. Construct a positive rational split
\[
 x^3+c^3=g_x^3+h_x^3,\qquad
 (g_x,h_x)\equiv(x,c)\pmod{101},\qquad
 (g_x,h_x)\equiv(c,x)\pmod{107}.
\]
The rational construction, not an assumed local-to-global implication,
starts with \(Z=(x_0,c,-x_0,-c)\) and applies the two Fermat secants
\(I_E I_D\) of [the nonzero-voltage note, §B](support-anchored-nonzero-exact-crt-voltage.md).
Use the unpermuted \(D=(12,1,-9,-10)\), its tangent direction
\((1,-144-81w,w,0)\), and choose \(w\equiv16\bmod101,\ w\equiv3\bmod107\)
close to the real root \(-1.730062036858501\) of the stated tangent
quadratic. Thus \(E\) is real-close to \(D\), but need not have the same
modular reductions where the swap is required. Renormalize the second
coordinate of the true output to the original exact \(c\); the first and the
negatives of the last two coordinates are \(x,g_x,h_x\). All four exact
splits, their positivity, the two modular patterns and the unit denominators
are checked with rational BigInts in the linked regression. The initial
\(x_0\) residues, in left-left-right-right order, are \((3,4,5,6)\) mod 101
and \((31,86,62,65)\) mod 107. The resulting \(x\) residues are
\((3,4,5,6)\) mod 101 and \((51,87,102,67)\) mod 107.

For each true interior edge \((x,y)\) prescribe arm scores
\[
 A_{xy}=g_x^3+g_y^3,\qquad B_{xy}=h_x^3+h_y^3.
\]
It follows exactly that \(A_{xy}+B_{xy}=x^3+y^3+9\); it also follows
without modular reduction that each of \(A_{xy},B_{xy}\) has zero alternating
sum around this four-cycle. Merely using the displayed pairs
\((g_x,g_y)\), \((h_x,h_y)\) as physical arms would in general reuse
roots between two edges. The next step is necessary for the actual private
geometry.

## 2. Private positive representatives of each exact arm score

For a prescribed score \(s>0\), use the smooth plane elliptic cubic
\(a^3+b^3=sc^3\) with flex origin \([1:-1:0]\). Start at the actual rational
point given by the corresponding pair \((g_x,g_y)\) or \((h_x,h_y)\).
In the four-edge order \(11,12,21,22\), interleaving the row arm then the
column arm for each edge, use the following finite group labels:

| arm | selected residue multiple \(k\) at both primes | order at 101 | order at 107 |
| --- | ---: | ---: | ---: |
| \(A_{11}\) | 2 | 102 | 18 |
| \(B_{11}\) | 4 | 51 | 18 |
| \(A_{12}\) | 5 | 51 | 18 |
| \(B_{12}\) | 5 | 51 | 108 |
| \(A_{21}\) | 8 | 51 | 18 |
| \(B_{21}\) | 8 | 51 | 54 |
| \(A_{22}\) | 7 | 34 | 18 |
| \(B_{22}\) | 14 | 51 | 18 |

These scores are \(p\)- and \(q\)-units in every arm, so both reductions
are smooth. At a prime \(r\equiv2\bmod3\), the cube map is bijective, giving
one affine second coordinate for each first coordinate and one point at
infinity; the order of the full group is \(r+1\). All eight rational points
are nontorsion: prime-to-residue-characteristic torsion injects under good
reduction ([Silverman, AEC, VII.3.1](https://www.math.ens.psl.eu/~obenoist/refs/Silverman.pdf#page=208)).
If a rational torsion order were divisible by 101 or 107, reduction at the
other prime would rule that out, since neither respective other group
order is divisible by the prime. The whole torsion order would therefore
divide \(\gcd(102,108)=6\), contrary to the checked residue orders.

The real group on this plane cubic is connected: the affine real points
are the continuous graph \(b=\sqrt[3]{s-a^3}\) on the whole real line, and
the single real point at infinity closes this graph in the smooth real
projective curve. It is a compact real circle group. For a nontorsion
point \(P_0\), the multiples of \([d]P_0\) remain dense on that circle
for any nonzero integer \(d\); this is irrational circle rotation (see
[Elkies, Math 223, real elliptic group](https://abel.math.harvard.edu/~elkies/M223.24/index.html)).
Take \(d\) to be the least common multiple of the two reduction orders in
the specified arm. The progression \([k+jd]P_0\) thus has **both** required
reductions and intersects the nonempty open arc \(a,b>0\). Choose one
such rational positive point per arm. This is only an existence step
for the final rational representatives, not a claim that the small
integers \(k\) alone attain the positive arc over \(\mathbb Q\).

The finite residue output of the eight selected arms, together with the
anchor and four interior roots, has 22 signed-injective raw residues at
each prime, and signed cubes are injective there as well. The four
ordinary defects are nonzero in both fields. The arms after taking
positive representatives still have the **same exact scores** \(A_{xy}\),
\(B_{xy}\); their unchanged strict CRT cells are \(A=(i,j_0)\),
\(B=(i_0,j)\) for the respective interior cell \((i,j)\). In both fields the
four interior edge scores are distinct and differ from the anchor. The
required 13 cells are consequently all different. The desired true
unordered pair can be selected in each cell, independently of which
pair is selected in unneeded cells.

Both of each chosen representative's affine coordinates are integral at
each prime: its projective reduction is a finite affine point (third
projective coordinate a unit in a normalized integral model of the
point). Thus one common positive denominator clearance prime to \(pq\)
makes every root an integer. All exact cube equalities and the exact zero
voltage survive this single scaling, as do the signed injectivity,
the two nonzero native carries with their complementary divisor marks,
and the two ordinary-defect cuts.

## 3. What this rules out, and what it does not

The [reproducible check](../experiments/check_support_anchored_flat_exact_crt_cycle.js)
verifies the **exact rational splits and potentials**, the finite group
computations including the two good reductions and the full privacy
checks, and the residue data deciding the prescribed CRT cells. The final
positive rational arm choice uses the explicit real density argument
above; the script does not claim to print those eight often large
representatives. In each binary field check the literal pair score is
unchanged by the secant addition formulas. Over \(\mathbb Q\), using the
same fixed score cubic in each progression preserves the exact score
and never changes the original roots forming the interior cycle.

In particular a deterministic rule saying that an individual genuine
strict ordinary-off-diagonal private cycle must have nonzero voltage is
false. This does not build a superlinear flat root graph. Here each of
the four edges has its own two private arms, and making \(E\) edges with
all their arms separately private would use \(\gg E\) physical roots.
The true superlinear supplier instead reuses each row/column arm on
many **different** edges, though a single doubly-rainbow cycle never does.
Consequently the unresolved rigidity question is joint reuse of the
same vertex potentials and the same genuine cubic pair representations
over many overlapping cycles, not local nonexistence of flatness.
