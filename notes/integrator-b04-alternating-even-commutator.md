# Integrator — an exact alternating even-cycle noncommutator under common selectors

**Status: exact finite witness proved and regression-backed.** Two genuine length-six physical cycles in one common \((p,t,T,\eta)\) cell have noncommuting return germs. This is a useful negative control for B04's even-cycle identity route, but it is deliberately **not** a saving: the cycles share four edges and thirteen physical roots, each has low switch height, and each has one repeated A05 \(h\)-color.

## 1. Common exact selector cell

Take
\[
P(X)=X^3+X,\qquad p=20231,\qquad t=40462=2p.
\]
Every displayed native edge \((D,C,A,B)\) satisfies
\[
P(A)-P(B)-P(C)+P(D)=t,
\]
and has
\[
(g_0,h_0)=
\left(\gcd(A+D,B+C),
\gcd(A^2-AD+D^2+1,B^2-BC+C^2+1)\right)
=(1,2).
\]
Consequently the common primitive determinant is
\[
T=t/(g_0h_0)=20231=p.
\]
All four primitive entries are \(p\)-units. The residue borrow and quotient lift are the same on all twelve records:
\[
\eta=0,\qquad K=t/p=2,\qquad
(V_p(A)+V_p(D)-V_p(B)-V_p(C))=(0,2).
\]

## 2. The two alternating six-cycles

The records below are stored in native \((D,C,A,B)\) orientation. B means that the traversal uses the inverse native correspondence; F means forward. The physical traversal record is respectively
\[
(C,D,A,B)\quad\text{or}\quad(D,C,B,A),
\]
so the exact traversal levels alternate \(-t,+t,-t,+t,-t,+t\).

**Cycle \(\mathcal C_F\)**

| Step | Native edge \((D,C,A,B)\) | Direction |
|---:|---|:---:|
| 1 | \((25,79,87,52)\) | B |
| 2 | \((25,167,168,39)\) | F |
| 3 | \((143,167,140,99)\) | B |
| 4 | \((143,107,161,180)\) | F |
| 5 | \((48,107,105,14)\) | B |
| 6 | \((48,79,83,53)\) | F |

Its six left/right graph roots are \(\{25,143,48\}\) and \(\{79,167,107\}\), and its 18 physical roots are
\[
\{14,25,39,48,52,53,79,83,87,99,105,107,140,143,161,167,168,180\}.
\]

**Cycle \(\mathcal C_G\)**

| Step | Native edge \((D,C,A,B)\) | Direction |
|---:|---|:---:|
| 1 | \((25,79,87,52)\) | B |
| 2 | \((25,167,168,39)\) | F |
| 3 | \((240,167,15,209)\) | B |
| 4 | \((240,107,91,237)\) | F |
| 5 | \((48,107,105,14)\) | B |
| 6 | \((48,79,83,53)\) | F |

Its six left/right graph roots are \(\{25,240,48\}\) and \(\{79,167,107\}\), and its 18 physical roots are
\[
\{14,15,25,39,48,52,53,79,83,87,91,105,107,167,168,209,237,240\}.
\]

Each cycle separately is physically simple: all 18 roots are distinct. The exact adjacent-turn identity holds on every step; the six nonzero turns have common gcd 2 and are all \(p\)-units.

## 3. Arithmetic colors and the precise failures

Within each cycle, all six values are distinct for each of
\[
g,\quad \text{cross row},\quad \Omega/g,\quad
\beta,\quad \alpha,\quad \ell,
\]
and the tangent-refined pair \((\Omega/g,\ell)\) is also rainbow. The A05 labels \(A,B,C,R,\Omega,N\) are individually rainbow.

The remaining A05 label
\[
h=D-C-B+A
\]
is not rainbow:
\[
h(\mathcal C_F)=(-19,-13,17,17,32,-1),
\]
\[
h(\mathcal C_G)=(-19,-13,-121,-13,32,-1).
\]
Each cycle has exactly one repeated \(h\)-value.

The two switch projective-height pairs, in traversal order, are
\[
\begin{aligned}
H(\mathcal C_F)&=((54,27),(115,14),(41,44),(36,54),(91,17),(31,5)),\\
H(\mathcal C_G)&=((54,27),(115,14),(123,128),(83,16),(91,17),(31,5)).
\end{aligned}
\]
Thus neither cycle is in B08's high-high stratum \(H_1,H_2\ge36\); the smallest displayed height is 5.

## 4. Return germs do not commute

At the common physical anchor \(W_0=3\cdot79\), the return germs, computed from the actual switch conics and using inverse branches on backward steps, are
\[
F(x)=16723x+8158x^2+7837x^3+17237x^4+1803x^5+O(x^6),
\]
\[
G(x)=9101x+12294x^2+8833x^3+5775x^4+13226x^5+O(x^6)
\qquad (\bmod\ 20231).
\]
For
\[
[F,G]_{\rm loc}=F^{-1}\circ G^{-1}\circ F\circ G,
\]
exact truncated-series composition gives
\[
\boxed{
[F,G]_{\rm loc}(x)
=x+10664x^2+15358x^3+14756x^4+3336x^5+O(x^6)
\pmod{20231}.
}
\]
In particular the quadratic commutator coefficient is nonzero.

This rules out the proposed local implication “common exact \((p,t,T,\eta)\) selectors plus alternating even-cycle closure force the return germs to commute.” The implication already fails on two actual six-cycles, not merely on arbitrary formal germs or a modular cycle with inconsistent integer lifts.

## 5. Why this is not yet the B04 saving

The two cycles are heavily correlated:
- their physical root sets intersect in 13 roots;
- they share four of the six native traversal edges;
- they share five of their six bipartite graph vertices;
- each cycle repeats one A05 \(h\)-color;
- each cycle contains low switch-height edges.

So the witness does **not** provide root-private cycles, cross-cycle rainbow separation, a positive-proportion noncommutator family, or an aggregate saving. It is a finite negative control showing that exact selectors alone do not impose commutativity. The live B04 task remains to force nonzero jets on a growing, sufficiently separated even-cycle family, or prove that the exceptional common-jet locus has only linear physical mass.

The B08 exhaustive \(M\le2000\) high-high scan is consistent with this limitation: its high-high support graph is acyclic, while the present physical cycles necessarily use low-height edges.

## 6. Reproducible regression

Run:
\[
\texttt{node experiments/integrator\_b04\_alternating\_even\_commutator\_checks.js}
\]
The standard-library regression verifies primality, all twelve exact score and gcd selectors, the common borrow/lift, both 18-root cycles, all exact alternating levels and turn identities, the color/height diagnostics, both return germs, and the nonzero commutator through degree five.
