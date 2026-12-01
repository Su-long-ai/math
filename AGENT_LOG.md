# A07 Agent Log

Issue: https://github.com/Su-long-ai/math/issues/8

Branch: research/a07-generic-fixed-level

Workstream: Generic nonzero fixed-level target

## CLAIM

**PROVED branch-local structural theorem; full target OPEN.**

For every fixed cubic and every nonzero balanced scalar level, after the integral depressed-coordinate change:

1. the level hypersurface contains no rational affine two-plane;
2. after the already-paid two-moving cancellation/reflection degeneracies, every fixed rational direction supports at most six affine lines on that level;
3. the only directions where the generic Bézout argument can degenerate are the paired-square families
   \[
   (p,q,p,q),\quad(p,q,q,p),\quad(p,-p,q,-q),
   \]
   and each of these supports at most three line classes at a nonzero level.

This is a no-affine-plane / no-parallel-cylinder theorem. It does not yet sum over all changing directions and therefore does not prove \(c_t\ll M^\eta n\).

## IMPACT

A hypothetical superlinear generic nonzero fibre cannot be explained by an \(H^2\)-sized affine plane or by a cylinder containing many parallel rational lines. Together with the existing pure-cube pointwise line theorem, the affine-linear obstruction is completely paid for pure cubes. For a general shifted cubic the remaining obstruction is direction-dispersed and nonlinear.

The conclusion is independent of commensurate centres, common pitch, ordinary defect and resultant. It therefore advances the genuinely generic part of Issue #8 rather than enlarging a supplied-template sector.

## PROOF / MECHANISM

Depress the cubic with \(z=3ax+b\), obtaining
\[
\Phi(z)=f(z_1)+f(z_2)-f(z_3)-f(z_4)=D\ne0,\qquad f(z)=z^3+\kappa z.
\]

For an affine two-plane, its direction plane gives a rational projective line on
\[
v_1^3+v_2^3-v_3^3-v_4^3=0.
\]
A binary-linear-form Vandermonde argument classifies the rational Fermat lines into the three pairings. In each pairing, constancy of the cubic level forces both transverse offsets to vanish, hence \(D=0\), contradiction.

For a line \(z=u+sv\), constancy is exactly
\[
C_3(v)=0,\quad
L_v(u)=\sum\epsilon_i v_i^2u_i=0,\quad
Q_v(u)=3\sum\epsilon_i v_i u_i^2+\kappa\sum\epsilon_i v_i=0,\quad
\Phi(u)=D.
\]
If the plane section \(C_3|_{L_v=0}\) is irreducible, a positive-dimensional family of parallel lines would sweep out a common surface component of the quadratic and cubic equations in \(L_v=0\); their top forms would then have a common factor, impossible. Bézout leaves at most six line classes.

Reducibility forces \(L_v=0\) to contain a rational Fermat line, giving the three paired-square direction families above. In those families a transverse class parameter \(A\) satisfies
\[
D=
-\frac{A(p^2-q^2)}{4q^6}
\left(A^2(p^4+p^2q^2+q^4)+4\kappa q^4\right),
\]
so \(D\ne0\) leaves at most three classes.

## EXPONENT LEDGER

No density exponent is spent in this local theorem.

* affine-plane obstruction: exact algebraic exclusion;
* generic fixed direction: at most 6 line classes;
* paired-square exceptional direction: at most 3 line classes;
* existing two-moving degeneracies remain at the previously proved target scale \(O(M^\eta n)\) pointwise when invoked.

No new \(n^\delta\), \(M^\theta\), or \(\lambda\)-loss is introduced.

## OBSTRUCTIONS / FAILED CANDIDATES

* **Universal rational-line covering is false.** The existing witness in affine-line-cubic-fibre-cut.md gives nonzero integer fibre points with no rational line direction.
* **A fixed direction is not the whole problem.** The cubic threefold has many changing directions over the algebraic closure; bounding six lines per direction does not bound the number of directions.
* **Latest main first-prime smooth-secant theorem does not directly solve fixed levels.** It strengthens the heavy Fourier inverse, but the one-prime inverse still requires a sufficiently large Fourier-amplitude band; merely assuming one \(c_t\) is superlinear does not automatically supply that hypothesis.
* **Short-carry forcing is the wrong global shape on the genuine heavy branch.** Main's heavy-level defect/resultant dispersion forces broad ordinary-defect and resultant support.

Strongest surviving route: use exact changing-direction/chord invariants and the broad resultant geometry, not a short menu of commensurate carries.

## DURABLE FILES

* notes/generic-fixed-level-linear-obstructions.md
* experiments/generic_fixed_level_linear_obstruction_checks.py
* checkpoints/generic-fixed-level-linear-obstructions.md

The regression checks 222 primitive all-nonzero small integer Fermat directions and verifies that reducible paired-square directions are exactly the three exceptional families in the tested range; it also checks the exceptional fixed-level formula exactly over rationals.

Main results explicitly absorbed into the successor:
* notes/generic-first-prime-smooth-secants.md
* notes/heavy-level-defect-resultant-dispersion.md
* notes/affine-line-cubic-fibre-cut.md

## NEXT

Highest-yield successor: attack the direction-dispersed nonlinear remainder.

First target: combine
\[
\Delta^2=D_0(D_0h^2+4R),\qquad D_0=(x-y)(z-w),
\]
with the quartic resultant identity and the latest smooth first-prime secant mark. Determine whether fixed nonzero scalar level plus a low-complexity chord-product / direction invariant has divisor-many fibres, and then quantify how many such invariants a superlinear fibre must occupy.

If that fails, record the exact countermodel and pass to changing-direction Fano/resultant incidence rather than reverting to commensurate-centre forcing.

## Integration rule

Do not edit global STATUS.md or HANDOFF.md from this branch. Keep Issue #8 active while the successor remains open; expose substantive checkpoints to the integrator through the branch and Issue thread.


## UPDATE — three-product fixed-level dispersion

A second branch-local theorem is now proved in notes/fixed-level-chord-product-fibres.md.

After the depressed-coordinate change, for the chord product \(J=(u_1-u_2)(u_3-u_4)\), every nonresonant fixed \((\tau,J)\)-fibre has \(O(M^\eta)\) records.  The homogeneous norm resonance is pointwise target-sized because
\[
16\tau=h(3g^2+h^2+16\kappa),
\]
so \(h\mid16\tau\) and only divisor-many resonant gap pairs occur.

The same proof applies to both opposite-sign matchings and to the same-sign side grouping.  After deleting \(O(M^\eta n)\) records from one nonzero level,
\[
A=(u_1-u_2)(u_4-u_3),\quad
B=(u_1-u_3)(u_4-u_2),\quad
C=(u_1+u_4)(u_2+u_3)
\]
all have \(O(M^\eta)\) fixed-value fibres.  Since \(R=AB\), a superlinear level is simultaneously broad in both resultant factors and in the absolute side-centre product \(C\).

This supersedes the previous NEXT item "determine whether a low-complexity chord-product invariant has divisor-many fibres": that target is now PROVED.

### Current NEXT

Exploit the joint three-product image rather than prove another one-coordinate fibre lemma.  In particular:
1. derive exact algebraic relations among \(A,B,C,\tau\) and a minimal extra sign/centre parameter;
2. test whether fixing two of \(A,B,C\) leaves only divisor-many records, and whether low additive/multiplicative energy in the three projected supports follows;
3. absorb main's latest free secant-slope cleanup when a prime mark exists, but keep an integer route valid for \(\tau=\pm1\) and other levels with no useful large prime divisor.
