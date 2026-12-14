# Joint square and cubic residues over genuine raw zero

**PROVED.** No scalar excess or near-sixth model is assumed.
Fix an integral cubic \(f\) of degree three, \(0\le\mu<1/2\),
and let
\[
    X\subset[-M,M]\cap\mathbb Z,\qquad |X|=n,\quad M\le n^{2+\mu+o(1)}.
\]
For \(s\) fixed, let
\[
   H_s=\{(\Delta_2,\Delta f):\ \Delta_1=0
                       \text{ on two ordered }s\text{-words from }X\}.
\]
Here \(\Delta_j\) compares the sums of \(j\)-th powers, and
the constraint is an **integer equality**. Fix \(\beta>0\) and
\(P=n^{\beta+o(1)}\). For each \(\epsilon>0\) there are a
sufficiently large fixed \(s\) and an \(\eta>0\) such that
except for \(O(n^{\beta-\eta})\) primes \(p\in[P,2P]\),
\[
 \boxed{\quad |H_s\bmod p|\ \ge\
       n^{\min(2\beta,\ 2-\mu+\beta,\ 4-\mu)-\epsilon} .\quad}       \tag{1}
\]
In particular at critical height \(\mu=0\), up to \(p\asymp n^2\)
the two residues simultaneously occupy \(p^2 n^{-o(1)}\) positions
in the fixed-loss sense. This is not the product of two estimates
made on different fibres. Every nonzero modular linear combination,
even one chosen *after* \(p\), then occupies at least \(pn^{-\epsilon-o(1)}\)
residues on the same words. By subtraction at the most occupied
square residue, at order \(2s\) there are also
\(pn^{-\epsilon-o(1)}\) cubic residues with \(\Delta_1=0\)
and \(\Delta_2\equiv0\bmod p\); the roles can be exchanged.
None of these last congruences is an integer equality.

## Proof

The inputs for the [rational projection profile](../notes/original-vector-projection-profile.md)
are uniform over **all rational directions**:

1. \(|H_6|\ge n^{4-\mu-o(1)}\). Indeed apply
   [Wooley, Theorem 1.1](https://arxiv.org/pdf/1708.01220)
   with the fixed polynomials \(x,x^2,f(x)\) (Wronskian
   \(12\operatorname{lc}(f)\ne0\)), \(s=6\) and coefficients
   \(1_X\). Orthogonality gives at most \(n^{6+o(1)}\)
   collisions among the \(n^6\) ordered words in the three
   coordinates, as \(M\) is polynomial in \(n\).
   Hence at least \(n^{6-o(1)}\) distinct triples occur.
   There are \(O(M)\) first coordinates; fix the largest fibre
   and subtract one representative there.
2. For every fixed \(\alpha>0\), at a sufficiently large common
   fixed order \(u\),
   \[
                    |H_u/V|\ge n^{2-\mu-\alpha}
                       \qquad(\dim V=1).
   \]
   If \(V\) contains no nonzero difference from \(H_u-H_u\),
   the quotient is injective and item 1 suffices for \(u\ge6\).
   Otherwise take such a difference as its direction. A primitive
   integral normal \((a,b)\) has polynomial height, say
   \(\le n^{12}\) for large \(n\) at every fixed order.
   The quotient count equals the number of values of
   \(\Delta(a x^2+b f(x))\) on this raw zero. For \(b=0\)
   use the square bound of the
   [summed prime tables](../notes/original-summed-prime-translations.md);
   otherwise use its cubic bound, uniform at this fixed coefficient
   height exponent. Take \(d=1,\ H=2\max(n^2,M)\) there,
   \(0<\eta'<1-2\mu\), and slack smaller than \(\alpha\).
   A signed comparison of \(v\) chords in its vertical estimate
   uses two \(2v\)-words. Pad the shorter orders by identical
   roots. The height exponent was fixed independently of the
   resulting order, so the use of the normal is not circular.

Here are details ensuring that the passage to fixed order does not
lose a hidden quantifier. If (1) fails for every fixed order and
power saving, select a sequence with
\(n^{\beta-o(1)}\) exceptional primes even for orders \(s_i\to\infty\)
growing sufficiently slowly (take \(s_i=i\) and choose \(n_i\)
arbitrarily large). The sets \(H_j\) increase with \(j\) and
\(H_j+H_j\subset H_{2j}\). There exists \(u_i\to\infty\) with
\(2u_i\le s_i\) and \(|H_{2u_i}|\le n_i^{o(1)}|H_{u_i}|\):
average the logarithmic increases at dyadic orders between
\(\sqrt{s_i}\) and \(s_i\), using the polynomial height bound.
Now apply the profile theorem to \(A=H_{u_i}\). The endpoints
and every line obey items 1–2 with arbitrarily small fixed slack.
This contradicts failure at \(s_i\), since \(H_{u_i}\subset H_{s_i}\).
The same argument with a positive fraction of bad integers proves
the density-one integer version.

## Exact boundary

For any fixed \(\beta\le 2-\mu\) we can retain **individual**
slopes or subtract a base inside one modular line as above.
But no amount of near-fullness of these projections alone rules
out a bounded-order graph over a longer integer square axis.
For example take \(B=n^2\) and
\[
               K=\{(i+Bj,i):0\le i,j<B\}.
\]
It has \(B^2\) points, fixed-order signed folds of size
\(O_s(B^2)\), every scalar rational projection has at least
\(B\) points, and for primes \(p\nmid B\) the image has
\(\min(B,p)^2\) points. Yet the first coordinate determines
the second on \(K\); at every fixed signed order a zero first
coordinate allows only \(O_s(1)\) second coordinates (bounded
carries). This is a test of the inference, **not** a true cubic
counterexample. The [exact finite audit](../experiments/original_vector_projection_profile.py)
also uses actual roots and a fifth-scale dilation.

**Next falsifiable step.** Can the simultaneous prime readings be
lifted to \(p^2\) at \(p\asymp n\) for the genuine raw-zero set,
or can one use the same representatives to force polynomially many
values of \(\Delta f\) at \(\Delta_1=\Delta_2=0\) on an appropriate
sparse subalphabet? Even a prime-power projection would still
require a separate integer argument: the graph example works
also with any modulus coprime to \(B\).
The original scalar eighth moment is **OPEN**.
