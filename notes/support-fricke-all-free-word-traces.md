# All nontrivial word traces detect the same actual Fricke denominator

This extends the [Vieta-coordinate denominator cut](support-fricke-denominator-transport.md)
from primitive-coordinate words to **every nonidentity word in the free
group on two generators**, including commutators and long nonprimitive
words. It is an exact local identity at the bad primes of a true
four-root block and gives the same global \(M^\epsilon n^5\) cut whenever
the original actual blocks supply a rational word-trace comparison.
No such comparison is inferred from modular connectivity, or from the
fact that a cubic correspondence has parameterized monodromy.

## 1. Exact physical trace triple

Use the same literal \(t,h\ne0\), with depressed physical roots and
Fricke coordinates \(\xi,S,T\). Put
\[
                 (a,b,c)=(-2\xi,-2S,-2T).
\]
These are the traces of \(A,B,AB\) in the usual \(\mathrm{SL}_2\)
representation. For a formal group word \(w\), its trace is a universal
integral polynomial in \(a,b,c\): replace inverse letters by
\(A^{-1}=aI-A,\ B^{-1}=bI-B\), use cyclic invariance of trace, and
reduce repeated adjacent letters using Cayley--Hamilton. The remaining
cyclically alternating words are powers of \(AB\) up to rotation, whose
traces satisfy the same recurrence with coefficient \(c\). This also
defines the trace at special representations by polynomial specialization.

For a prime \(\ell\nmid6t\), all such word traces are integral if
\(\ell\nmid h\): the starting triple is integral. If
\(e=v_\ell(h)>0\), the exact Fricke equation forces the starting
\(a,b,c\) all to have pole order exactly \(e\), as in the linked
note. This holds for any \(\kappa\).

## 2. A local rank-one computation for any free word

Work at such a bad prime, with uniformizer \(\pi=\ell\).
By Hensel, \(a^2-4=a^2(1-4/a^2)\) is a square in
\(\mathbb Q_\ell\); choose the eigenvalue \(\lambda\) of pole \(e\).
Use the explicit local representation
\[
 A=\begin{pmatrix}\lambda&0\\0&\lambda^{-1}\end{pmatrix},\quad
 B=\begin{pmatrix}u&1\\d&v\end{pmatrix},\quad d=uv-1,
\quad
 u=\frac{c-\lambda^{-1}b}{\lambda-\lambda^{-1}},\quad
 v=\frac{\lambda b-c}{\lambda-\lambda^{-1}}.
\]
It has determinant one and the indicated traces. The coordinate
\(u\) is a unit, and \(v,d\) have pole order \(e\). In particular
if \(u_0,v_0,d_0\) denote the reductions of \(u,\pi^e v,\pi^e d\),
then \(d_0=u_0v_0\) with all three nonzero.

Put \(C=AB\). The reductions of \(\pi^e\) times each of
\(A,A^{-1},B,B^{-1},C,C^{-1}\) are nonzero rank-one matrices.
Ignoring nonzero scalar factors, their column and row vectors are
\[
\begin{array}{c|cc}
 &\text{column}&\text{row}\\ \hline
 A&e_1&e_1^\top\\
 A^{-1}&e_2&e_2^\top\\
 B&e_2&(d_0,v_0)\\
 B^{-1}&(v_0,-d_0)^\top&e_1^\top\\
 C&e_1&(u_0,1)\\
 C^{-1}&(-1,u_0)^\top&e_2^\top .
\end{array}
\]
Obtain this by multiplication and inversion of the displayed two
matrices; the entries with \(\lambda^{-1}\) are lower order in
\(C\)'s bottom row and \(C^{-1}\)'s first column.

Take a nonidentity free-group word and use its nonempty cyclic
reduction. In its cyclic sequence merge every neighboring
\(AB\) into \(C\) and every \(B^{-1}A^{-1}\) into \(C^{-1}\).
These pairs cannot overlap. Let \(m(w)\ge1\) be the number of
tokens after merging. In a product of the rank-one reductions
the only possible zero consecutive row--column contractions are
\[
\begin{array}{c|c}
\text{current token}&\text{next token with zero contraction}\\ \hline
 A&A^{-1},B\\
 A^{-1}&A,C\\
 B&B^{-1},C^{-1}\\
 B^{-1}&A^{-1},B\\
 C&B^{-1},C^{-1}\\
 C^{-1}&A,C .
\end{array}
\]
The entries involving \(u_0v_0-d_0\) vanish by the above identity;
all other entries not listed are units. Each listed adjacency
either expands to a forbidden adjacent cancellation in the original
cyclically reduced word, or is one of the two unmerged pairs,
which do not occur. This includes the last-to-first contraction.
The trace of the product of rank-one matrices is exactly the
product of these cyclic contractions. It is nonzero in
\(\mathbb F_\ell\). We conclude the exact formula
\[
             -v_\ell(\operatorname{tr}w(A,B))=e\,m(w).
\]
In particular \(m(w)\) depends only on the cyclic free word in
the two named generators, not on the prime, block, or choices of
the local matrices. It is between half the cyclic length and that
length. This computation also shows the canonical pair is faithful
and all its nontrivial elements have nonintegral trace at every
such prime; no global realization over \(\mathbb Q\) is required
for that local assertion.

## 3. Consequences on the original arbitrary source

Exactly as in the [denominator transport count](support-fricke-denominator-transport.md),
one may now use arbitrary nontrivial free-word traces, not just
Vieta coordinates. At any \(\ell\nmid6t\) their denominator support
equals that of the actual \(h\); equality of two such traces,
even at different free words of unbounded length, additionally
makes the exponent vectors proportional. An unseen word trace
integral outside a supplied polynomial-height prime support gives
a subpower ordinary-defect menu. This also applies to a nonempty
product of such traces and to a monic relation whose coefficients
are integral outside that supplied support. Use one actual
endpoint and the previous exact divisor completion to recover the
rest of the original eight roots at \(M^\epsilon n^5\) scale.

The word \(w\) may be chosen separately for each actual block.
For example any exact torsion relation in an actual
representation (including a kernel relation) yields an integral
rational word trace, hence all primes of \(h\) lie over those of
\(6t\); this whole sector is globally \(M^\epsilon n^5\) as
well. This assertion is about an abstractly nonidentity word
having finite order in a characteristic-zero representation. A
congruence modulo \(r\), where every group element has finite
order, is not evidence for it. No relation of this kind is
currently forced on the generic actual residual corpus.

[Exact regression](../experiments/check_support_fricke_all_word_traces.js)
checks trace recurrence and valuations for all cyclically
reduced words of length at most seven on three literal physical
blocks, including an actual ordinary prime of exponent two.
